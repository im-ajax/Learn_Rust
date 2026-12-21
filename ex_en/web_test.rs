// the same app(), but now sending requests directly without starting a server
use axum::{
    body::Body,
    extract::{Path, State},
    http::{Request, StatusCode},
    routing::get,
    Json, Router,
};
use http_body_util::BodyExt;
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tower::ServiceExt; // oneshot

#[derive(Clone, Serialize)]
struct Todo {
    id: u32,
    text: String,
}
#[derive(Deserialize)]
struct NewTodo {
    text: String,
}
type AppState = Arc<Mutex<Vec<Todo>>>;

async fn list(State(db): State<AppState>) -> Json<Vec<Todo>> {
    Json(db.lock().unwrap().clone())
}
async fn create(State(db): State<AppState>, Json(n): Json<NewTodo>) -> (StatusCode, Json<Todo>) {
    let mut v = db.lock().unwrap();
    let t = Todo { id: v.len() as u32 + 1, text: n.text };
    v.push(t.clone());
    (StatusCode::CREATED, Json(t))
}
async fn get_one(State(db): State<AppState>, Path(id): Path<u32>) -> Result<Json<Todo>, StatusCode> {
    db.lock().unwrap().iter().find(|t| t.id == id).cloned().map(Json).ok_or(StatusCode::NOT_FOUND)
}

fn app(state: AppState) -> Router {
    Router::new()
        .route("/todos", get(list).post(create))
        .route("/todos/{id}", get(get_one))
        .with_state(state)
}

async fn send(app: &Router, method: &str, uri: &str, body: &str) -> (StatusCode, String) {
    let req = Request::builder()
        .method(method)
        .uri(uri)
        .header("content-type", "application/json")
        .body(Body::from(body.to_string()))
        .unwrap();
    let res = app.clone().oneshot(req).await.unwrap();
    let status = res.status();
    let bytes = res.into_body().collect().await.unwrap().to_bytes();
    (status, String::from_utf8(bytes.to_vec()).unwrap())
}

#[tokio::main]
async fn main() {
    let app = app(Arc::new(Mutex::new(Vec::new())));
    for (m, uri, body) in [
        ("POST", "/todos", r#"{"text":"buy milk"}"#),
        ("POST", "/todos", r#"{"text":"learn Rust"}"#),
        ("GET", "/todos", ""),
        ("GET", "/todos/2", ""),
        ("GET", "/todos/9", ""),
        ("POST", "/todos", r#"{"txt":"wrong field"}"#),
    ] {
        let (status, text) = send(&app, m, uri, body).await;
        println!("{} {:<9} → {} {}", m, uri, status.as_u16(), text);
    }
}
