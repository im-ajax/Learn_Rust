// NORUN: the server runs forever, so it isn't run here (but it is compile-checked)
use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::get,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};

#[derive(Clone, Serialize)]
struct Todo {
    id: u32,
    text: String,
    done: bool,
}

#[derive(Deserialize)]
struct NewTodo {
    text: String,
}

#[derive(Default)]
struct Db {
    next: u32,
    todos: Vec<Todo>,
}

type AppState = Arc<Mutex<Db>>;

// our own error type → an HTTP response
enum AppError {
    NotFound(u32),
    BadInput(&'static str),
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (code, msg) = match self {
            AppError::NotFound(id) => (StatusCode::NOT_FOUND, format!("#{} not found", id)),
            AppError::BadInput(m) => (StatusCode::BAD_REQUEST, m.to_string()),
        };
        (code, Json(serde_json::json!({ "error": msg }))).into_response()
    }
}

async fn list(State(db): State<AppState>) -> Json<Vec<Todo>> {
    Json(db.lock().unwrap().todos.clone())
}

async fn create(State(db): State<AppState>, Json(input): Json<NewTodo>) -> Result<(StatusCode, Json<Todo>), AppError> {
    if input.text.trim().is_empty() {
        return Err(AppError::BadInput("text is empty"));
    }
    let mut db = db.lock().unwrap(); // released before any await, so the std Mutex is fine
    db.next += 1;
    let t = Todo { id: db.next, text: input.text, done: false };
    db.todos.push(t.clone());
    Ok((StatusCode::CREATED, Json(t)))
}

async fn get_one(State(db): State<AppState>, Path(id): Path<u32>) -> Result<Json<Todo>, AppError> {
    db.lock().unwrap().todos.iter().find(|t| t.id == id).cloned().map(Json).ok_or(AppError::NotFound(id))
}

pub fn app() -> Router {
    let state: AppState = Arc::new(Mutex::new(Db::default()));
    Router::new()
        .route("/", get(|| async { "Rust todo API is running 🦀" }))
        .route("/todos", get(list).post(create))
        .route("/todos/{id}", get(get_one))
        .with_state(state)
}

#[tokio::main]
async fn main() {
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("listening on http://127.0.0.1:3000");
    axum::serve(listener, app()).await.unwrap();
}
