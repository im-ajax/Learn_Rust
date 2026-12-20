use std::collections::{BTreeMap, BinaryHeap, HashSet, VecDeque};

fn main() {
    // HashSet: অনন্য মান
    let a: HashSet<i32> = [1, 2, 3, 4].into_iter().collect();
    let b: HashSet<i32> = [3, 4, 5].into_iter().collect();
    let mut both: Vec<_> = a.intersection(&b).collect();
    both.sort();
    println!("দুটোতেই: {:?}, ২ আছে? {}", both, a.contains(&2));
    let mut uniq: Vec<i32> = vec![3, 1, 3, 2, 1].into_iter().collect::<HashSet<_>>().into_iter().collect();
    uniq.sort();
    println!("অনন্য: {:?}", uniq);

    // BTreeMap: সাজানো
    let mut marks = BTreeMap::new();
    marks.insert("জয়া", 88);
    marks.insert("অমিত", 75);
    marks.insert("বিনু", 92);
    for (name, m) in &marks {
        println!("{}: {}", name, m); // key অনুযায়ী সাজানো ক্রমে
    }
    for (name, m) in marks.range("অ".."ব") {
        println!("অ–ব রেঞ্জে: {} {}", name, m);
    }

    // VecDeque: কিউ
    let mut q = VecDeque::new();
    q.push_back("প্রথম");
    q.push_back("দ্বিতীয়");
    q.push_front("জরুরি");
    while let Some(job) = q.pop_front() {
        print!("{} → ", job);
    }
    println!("শেষ");

    // BinaryHeap: সবসময় বড়টা আগে
    let mut heap = BinaryHeap::from(vec![3, 9, 1, 7]);
    heap.push(5);
    print!("বড় থেকে: ");
    while let Some(x) = heap.pop() {
        print!("{} ", x);
    }
    println!();
}
