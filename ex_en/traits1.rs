// the contract: to be a Summary you must have summarize_author
trait Summary {
    fn summarize_author(&self) -> String;

    // default method: override it if you like, otherwise this runs
    fn summarize(&self) -> String {
        format!("(Read more from {}…)", self.summarize_author())
    }
}

struct Article {
    title: String,
    author: String,
}

struct Tweet {
    user: String,
    text: String,
}

impl Summary for Article {
    fn summarize_author(&self) -> String {
        self.author.clone()
    }
    // summarize overridden
    fn summarize(&self) -> String {
        format!("{} — written by {}", self.title, self.author)
    }
}

impl Summary for Tweet {
    fn summarize_author(&self) -> String {
        format!("@{}", self.user)
    }
    // summarize not overridden: the default runs
}

// trait bounds: three ways to write the same thing
fn notify(item: &impl Summary) {
    println!("News! {}", item.summarize());
}

fn notify2<T: Summary>(a: &T, b: &T) {
    println!("two: {} | {}", a.summarize(), b.summarize());
}

fn describe<T>(item: &T) -> String
where
    T: Summary,
{
    format!("[{}]", item.summarize_author())
}

// returning impl Trait
fn make_tweet() -> impl Summary {
    Tweet { user: String::from("rustlang"), text: String::from("new release!") }
}

fn main() {
    let a = Article { title: String::from("Rust 2024"), author: String::from("Mita") };
    let t = Tweet { user: String::from("tonmoy"), text: String::from("hello") };
    notify(&a);
    notify(&t);
    println!("tweet text: {}", t.text);
    let t2 = Tweet { user: String::from("mita"), text: String::from("good morning") };
    notify2(&t, &t2);
    // notify2(&a, &t); // error: must be the same T; Article and Tweet differ
    notify(&make_tweet()); // the return type is hidden, but it is a Summary
    println!("{}", describe(&a));
}
