use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")] // Rust-এ snake_case, JSON-এ camelCase
struct User {
    user_name: String,
    age: u8,
    #[serde(default)] // JSON-এ না থাকলে Default (খালি Vec)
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
        "userName": "রিয়া",
        "age": 12,
        "address": { "city": "ঢাকা", "zip": 1207 },
        "role": { "type": "admin", "level": 3 }
    }"#;

    let u: User = serde_json::from_str(json)?;
    println!("নাম {}, শহর {}, শখ {:?}, role {:?}", u.user_name, u.address.city, u.hobbies.len(), u.role);

    let back = serde_json::to_string(&u)?;
    println!("{}", back); // email নেই, কারণ None

    // ফেরত পড়লে একই হয়
    let again: User = serde_json::from_str(&back)?;
    println!("গোল ঘুরে একই? {}", again == u);

    // টাইপ না জানলে: serde_json::Value
    let v: serde_json::Value = serde_json::from_str(r#"{"a": [1, 2, {"b": true}]}"#)?;
    println!("v[a][2][b] = {}", v["a"][2]["b"]);
    let built = serde_json::json!({ "ভাষা": "Rust", "বছর": 2015, "নিরাপদ": true });
    println!("{}", built["ভাষা"].as_str().unwrap());

    // ভুল JSON-এ পরিষ্কার এরর
    let bad: Result<User, _> = serde_json::from_str(r#"{"userName": "x", "age": 300}"#);
    println!("এরর: {}", bad.unwrap_err());
    Ok(())
}
