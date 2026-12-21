// RELEASE
use std::collections::HashMap;
use std::time::Instant;

fn count_owned(text: &str) -> HashMap<String, usize> {
    let mut m = HashMap::new();
    for w in text.split_whitespace() {
        *m.entry(w.to_string()).or_insert(0) += 1;
    }
    m
}

fn count_borrowed(text: &str) -> HashMap<&str, usize> {
    let mut m = HashMap::new();
    for w in text.split_whitespace() {
        *m.entry(w).or_insert(0) += 1;
    }
    m
}

fn main() {
    let text = "the quick brown fox jumps over the lazy dog ".repeat(100_000);

    let t = Instant::now();
    let a = count_owned(&text);
    let ta = t.elapsed();

    let t = Instant::now();
    let b = count_borrowed(&text);
    let tb = t.elapsed();

    let same = a.len() == b.len() && b.iter().all(|(k, v)| a.get(*k) == Some(v));
    println!("String key:  {:?}", ta);
    println!("&str key:    {:?}", tb);
    println!("same result? {} | 'the' = {}", same, b["the"]);
    println!("&str faster? {}", tb < ta);
}
