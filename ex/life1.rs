// 'a: ফেরত রেফারেন্স x আর y দুজনের মধ্যে যার আয়ু কম, ততক্ষণ বৈধ
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

// struct-এ রেফারেন্স রাখলে lifetime লিখতে হয়:
// Excerpt কখনো তার part-এর মালিকের চেয়ে বেশিদিন বাঁচবে না
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    fn announce(&self, msg: &str) -> &str {
        println!("ঘোষণা: {}", msg);
        self.part // elision নিয়ম ৩: self-এর lifetime পায়
    }
}

fn main() {
    let s1 = String::from("long string");
    {
        let s2 = String::from("xyz");
        let r = longest(&s1, &s2);
        println!("বড়টি: {}", r); // s2 বেঁচে থাকতেই ব্যবহার — ঠিক আছে
    }

    let novel = String::from("একদা এক রাজা ছিল। তার তিন ছেলে।");
    let first = novel.split('।').next().unwrap_or("");
    let ex = Excerpt { part: first };
    println!("{}", ex.announce("প্রথম বাক্য"));

    let forever: &'static str = "আমি পুরো প্রোগ্রাম বাঁচি";
    println!("{}", forever);
}
