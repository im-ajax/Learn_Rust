use std::collections::{BTreeMap, HashMap};

fn main() {
    let text = "the cat and the dog and the bird and a cat";
    let mut counts: HashMap<&str, usize> = HashMap::new();
    for w in text.split_whitespace() {
        *counts.entry(w).or_insert(0) += 1;
    }
    let mut v: Vec<(&str, usize)> = counts.into_iter().collect();
    v.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));
    println!("শীর্ষ ৩: {:?}", &v[..3]);

    let mut sorted: BTreeMap<&str, usize> = BTreeMap::new();
    for w in text.split_whitespace() {
        *sorted.entry(w).or_insert(0) += 1;
    }
    println!("বর্ণানুক্রমে: {:?}", sorted);
}
