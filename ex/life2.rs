// দুটি আলাদা lifetime: ফেরত শুধু x-এর সাথে বাঁধা
fn first_word<'a, 'b>(x: &'a str, _sep: &'b str) -> &'a str {
    x.split_whitespace().next().unwrap_or("")
}

// struct যা একটি রেফারেন্স রাখে
#[derive(Debug)]
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    // নিয়ম ৩: ফেরত self-এর lifetime পায়
    fn announce(&self, msg: &str) -> &str {
        println!("announcement: {}", msg);
        self.part
    }
    // স্পষ্টভাবে 'a ফেরত: Excerpt মরে গেলেও টুকরো বেঁচে থাকে
    fn part(&self) -> &'a str {
        self.part
    }
}

// একটি ছোট parser যা মূল টেক্সটকে কপি না করে ভাগ করে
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
        piece = tmp.part(); // tmp মরে যাবে, কিন্তু piece novel-কে নির্দেশ করে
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
