use std::collections::HashMap;

fn main() {
    let mut stock: HashMap<String, u32> = HashMap::new();
    stock.insert(String::from("আম"), 50);
    stock.insert(String::from("জাম"), 30);
    stock.insert(String::from("আম"), 55);       // একই key: আগের মান বদলে যায়

    // পড়া
    match stock.get("আম") {
        Some(n) => println!("আম আছে {}টি", n),
        None => println!("আম নেই"),
    }
    println!("{}", stock.get("কলা").copied().unwrap_or(0));
    println!("আছে জাম? {}", stock.contains_key("জাম"));

    // entry: না থাকলে বসাও
    stock.entry(String::from("কলা")).or_insert(20);
    stock.entry(String::from("আম")).or_insert(999); // আছে, তাই বদলায় না
    *stock.entry(String::from("জাম")).or_insert(0) += 5; // আছে: বাড়াও

    // বদলানো
    if let Some(n) = stock.get_mut("কলা") {
        *n -= 2;
    }
    stock.remove("জাম");

    // ক্রম এলোমেলো, তাই সাজিয়ে দেখাই
    let mut items: Vec<(&String, &u32)> = stock.iter().collect();
    items.sort();
    for (k, v) in &items {
        println!("{}: {}", k, v);
    }

    // শব্দ গোনা
    let text = "আম জাম আম কাঁঠাল আম জাম";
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

    // দুটি Vec থেকে HashMap
    let names = ["রিয়া", "তন্ময়"];
    let ages = [12, 14];
    let m: HashMap<_, _> = names.iter().zip(ages.iter()).collect();
    println!("{}", m.len());
}
