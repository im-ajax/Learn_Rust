// 'a: the returned reference is valid as long as the shorter-lived of x and y
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

// a struct holding a reference needs a lifetime:
// an Excerpt can never outlive the owner of its part
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    fn announce(&self, msg: &str) -> &str {
        println!("announcement: {}", msg);
        self.part // elision rule 3: gets self's lifetime
    }
}

fn main() {
    let s1 = String::from("long string");
    {
        let s2 = String::from("xyz");
        let r = longest(&s1, &s2);
        println!("the larger one: {}", r); // used while s2 is alive: fine
    }

    let novel = String::from("Once there was a king. He had three sons.");
    let first = novel.split('।').next().unwrap_or("");
    let ex = Excerpt { part: first };
    println!("{}", ex.announce("first sentence"));

    let forever: &'static str = "I live for the whole program";
    println!("{}", forever);
}
