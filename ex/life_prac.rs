fn shorter<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.chars().count() <= b.chars().count() { a } else { b }
}

struct Book<'a> {
    title: &'a str,
    author: &'a str,
}

impl<'a> Book<'a> {
    fn summary(&self) -> String {
        format!("'{}' — লেখক {}", self.title, self.author)
    }
}

fn main() {
    println!("{}", shorter("আম", "কাঁঠাল"));
    let t = String::from("পথের পাঁচালী");
    let a = String::from("বিভূতিভূষণ বন্দ্যোপাধ্যায়");
    let b = Book { title: &t, author: &a };
    println!("{}", b.summary());
}
