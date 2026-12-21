// two separate lifetimes: the result is tied only to x
fn first_word<'a, 'b>(x: &'a str, _sep: &'b str) -> &'a str {
    x.split_whitespace().next().unwrap_or("")
}

// a struct that holds a reference
#[derive(Debug)]
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    // rule 3: the result gets self's lifetime
    fn announce(&self, msg: &str) -> &str {
        println!("announcement: {}", msg);
        self.part
    }
    // returns 'a explicitly: the piece lives on even after the Excerpt dies
    fn part(&self) -> &'a str {
        self.part
    }
}

// a tiny parser that splits the text without copying it
struct KeyValue<'a> {
    key: &'a str,
    value: &'a str,
}

fn parse_line(line: &str) -> Option<KeyValue<'_>> {
    let (k, v) = line.split_once('=')?;
    Some(KeyValue { key: k.trim(), value: v.trim() })
}

fn main() {
    let novel = String::from("Long ago. There was a king.");
    let sentence = novel.split('।').next().unwrap();
    let ex = Excerpt { part: sentence };
    println!("{:?}", ex);
    println!("{}", ex.announce("attention please"));

    let piece;
    {
        let tmp = Excerpt { part: &novel[..] };
        piece = tmp.part(); // tmp will die, but piece points into novel
    }
    println!("{}", first_word(piece, " "));

    let config = String::from("name = Riya\nage = 12\nbad line");
    for line in config.lines() {
        match parse_line(line) {
            Some(kv) => println!("{} → {}", kv.key, kv.value),
            None => println!("could not parse: {}", line),
        }
    }
}
