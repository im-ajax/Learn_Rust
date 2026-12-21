fn shorter<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.chars().count() <= b.chars().count() { a } else { b }
}

struct Book<'a> {
    title: &'a str,
    author: &'a str,
}

impl<'a> Book<'a> {
    fn summary(&self) -> String {
        format!("'{}' by {}", self.title, self.author)
    }
}

fn main() {
    println!("{}", shorter("mango", "jackfruit"));
    let t = String::from("Pather Panchali");
    let a = String::from("Bibhutibhushan Bandyopadhyay");
    let b = Book { title: &t, author: &a };
    println!("{}", b.summary());
}
