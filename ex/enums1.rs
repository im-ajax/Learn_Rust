#[derive(Debug)]
enum Light {
    Red,
    Yellow,
    Green,
}

impl Light {
    fn seconds(&self) -> u32 {
        match self {
            Light::Red => 60,
            Light::Yellow => 5,
            Light::Green => 45,
        }
    }
}

// প্রতিটি ভ্যারিয়েন্টে আলাদা ধরনের ডেটা
#[derive(Debug)]
enum Message {
    Quit,                        // ডেটা নেই
    Move { x: i32, y: i32 },     // struct-এর মতো
    Write(String),               // একটি String
    Color(u8, u8, u8),           // tuple-এর মতো
}

impl Message {
    fn describe(&self) -> String {
        match self {
            Message::Quit => String::from("turn it off"),
            Message::Move { x, y } => format!("move to ({x}, {y})"),
            Message::Write(text) => format!("write: {text}"),
            Message::Color(r, g, b) => format!("colour #{r:02x}{g:02x}{b:02x}"),
        }
    }
}

fn main() {
    for l in [Light::Red, Light::Yellow, Light::Green] {
        println!("{:?} stays {} seconds", l, l.seconds());
    }

    let msgs = [
        Message::Quit,
        Message::Move { x: 3, y: -1 },
        Message::Write(String::from("hello")),
        Message::Color(255, 128, 0),
    ];
    for m in &msgs {
        println!("{}", m.describe());
    }
}
