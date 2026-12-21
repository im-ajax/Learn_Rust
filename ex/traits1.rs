// চুক্তি: Summary পারতে হলে summarize_author লাগবেই
trait Summary {
    fn summarize_author(&self) -> String;

    // default method: চাইলে বদলাও, না চাইলে এটাই চলবে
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
    // summarize বদলালাম
    fn summarize(&self) -> String {
        format!("{} — written by {}", self.title, self.author)
    }
}

impl Summary for Tweet {
    fn summarize_author(&self) -> String {
        format!("@{}", self.user)
    }
    // summarize বদলাইনি: default চলবে
}

// trait bound — তিনভাবে লেখা, অর্থ একই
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

// impl Trait ফেরত দেওয়া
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
    // notify2(&a, &t); // এরর: একই T হতে হবে — Article আর Tweet আলাদা
    notify(&make_tweet()); // ফেরত টাইপ লুকানো, কিন্তু Summary পারে
    println!("{}", describe(&a));
}
