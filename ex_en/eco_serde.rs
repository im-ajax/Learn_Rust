use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")] // snake_case in Rust, camelCase in JSON
struct User {
    user_name: String,
    age: u8,
    #[serde(default)] // if missing in the JSON, use Default (an empty Vec)
    hobbies: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    email: Option<String>,
    address: Address, // nested
    role: Role,
}

#[derive(Debug, Serialize, Deserialize, PartialEq)]
struct Address {
    city: String,
    zip: u32,
}

#[derive(Debug, Serialize, Deserialize, PartialEq)]
#[serde(tag = "type", rename_all = "lowercase")] // {"type": "admin", "level": 3}
enum Role {
    Student,
    Admin { level: u8 },
}

fn main() -> Result<(), serde_json::Error> {
    let json = r#"{
        "userName": "Riya",
        "age": 12,
        "address": { "city": "Dhaka", "zip": 1207 },
        "role": { "type": "admin", "level": 3 }
    }"#;

    let u: User = serde_json::from_str(json)?;
    println!("name {}, city {}, hobbies {:?}, role {:?}", u.user_name, u.address.city, u.hobbies.len(), u.role);

    let back = serde_json::to_string(&u)?;
    println!("{}", back); // no email, because it was None

    // reading it back gives the same value
    let again: User = serde_json::from_str(&back)?;
    println!("same after the round trip? {}", again == u);

    // when you don't know the type: serde_json::Value
    let v: serde_json::Value = serde_json::from_str(r#"{"a": [1, 2, {"b": true}]}"#)?;
    println!("v[a][2][b] = {}", v["a"][2]["b"]);
    let built = serde_json::json!({ "language": "Rust", "year": 2015, "safe": true });
    println!("{}", built["language"].as_str().unwrap());

    // a clear error for bad JSON
    let bad: Result<User, _> = serde_json::from_str(r#"{"userName": "x", "age": 300}"#);
    println!("error: {}", bad.unwrap_err());
    Ok(())
}
