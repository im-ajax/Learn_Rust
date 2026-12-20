// চুক্তি: Summary পারতে হলে summarize_author লাগবেই
trait Summary {
    fn summarize_author(&self) -> String;

    // default method: চাইলে বদলাও, না চাইলে এটাই চলবে
    fn summarize(&self) -> String {
        format!("({} এর আরো পড়ুন…)", self.summarize_author())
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
        format!("{} — লিখেছেন {}", self.title, self.author)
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
    println!("খবর! {}", item.summarize());
}

fn notify2<T: Summary>(a: &T, b: &T) {
    println!("দুটি: {} | {}", a.summarize(), b.summarize());
}

fn describe<T>(item: &T) -> String
where
    T: Summary,
{
    format!("[{}]", item.summarize_author())
}

// impl Trait ফেরত দেওয়া
fn make_tweet() -> impl Summary {
    Tweet { user: String::from("rustlang"), text: String::from("নতুন রিলিজ!") }
}

fn main() {
    let a = Article { title: String::from("রাস্ট ২০২৪"), author: String::from("মিতা") };
    let t = Tweet { user: String::from("tonmoy"), text: String::from("হ্যালো") };
    notify(&a);
    notify(&t);
    println!("টুইটের লেখা: {}", t.text);
    let t2 = Tweet { user: String::from("mita"), text: String::from("শুভ সকাল") };
    notify2(&t, &t2);
    // notify2(&a, &t); // এরর: একই T হতে হবে — Article আর Tweet আলাদা
    notify(&make_tweet()); // ফেরত টাইপ লুকানো, কিন্তু Summary পারে
    println!("{}", describe(&a));
}
