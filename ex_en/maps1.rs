use std::collections::HashMap;

fn main() {
    let mut stock: HashMap<String, u32> = HashMap::new();
    stock.insert(String::from("mango"), 50);
    stock.insert(String::from("berry"), 30);
    stock.insert(String::from("mango"), 55);       // same key: the old value is replaced

    // reading
    match stock.get("mango") {
        Some(n) => println!("{} mangoes in stock", n),
        None => println!("no mangoes"),
    }
    println!("{}", stock.get("banana").copied().unwrap_or(0));
    println!("has berry? {}", stock.contains_key("berry"));

    // entry: insert if missing
    stock.entry(String::from("banana")).or_insert(20);
    stock.entry(String::from("mango")).or_insert(999); // already there, so it doesn't change
    *stock.entry(String::from("berry")).or_insert(0) += 5; // already there: increment

    // changing
    if let Some(n) = stock.get_mut("banana") {
        *n -= 2;
    }
    stock.remove("berry");

    // order is random, so sort before showing
    let mut items: Vec<(&String, &u32)> = stock.iter().collect();
    items.sort();
    for (k, v) in &items {
        println!("{}: {}", k, v);
    }

    // counting words
    let text = "mango berry mango jackfruit mango berry";
    let mut counts: HashMap<&str, usize> = HashMap::new();
    for w in text.split_whitespace() {
        *counts.entry(w).or_insert(0) += 1;
    }
    let mut c: Vec<_> = counts.into_iter().collect();
    c.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));
    for (w, n) in &c {
        print!("{}={} ", w, n);
    }
    println!();

    // a HashMap from two Vecs
    let names = ["Riya", "Tonmoy"];
    let ages = [12, 14];
    let m: HashMap<_, _> = names.iter().zip(ages.iter()).collect();
    println!("{}", m.len());
}
