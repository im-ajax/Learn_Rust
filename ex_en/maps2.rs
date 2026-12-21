use std::collections::{BTreeMap, BinaryHeap, HashSet, VecDeque};

fn main() {
    // HashSet: unique values
    let a: HashSet<i32> = [1, 2, 3, 4].into_iter().collect();
    let b: HashSet<i32> = [3, 4, 5].into_iter().collect();
    let mut both: Vec<_> = a.intersection(&b).collect();
    both.sort();
    println!("in both: {:?}, has 2? {}", both, a.contains(&2));
    let mut uniq: Vec<i32> = vec![3, 1, 3, 2, 1].into_iter().collect::<HashSet<_>>().into_iter().collect();
    uniq.sort();
    println!("unique: {:?}", uniq);

    // BTreeMap: sorted
    let mut marks = BTreeMap::new();
    marks.insert("Joya", 88);
    marks.insert("Amit", 75);
    marks.insert("Binu", 92);
    for (name, m) in &marks {
        println!("{}: {}", name, m); // in sorted key order
    }
    for (name, m) in marks.range("A".."J") {
        println!("in range A–J: {} {}", name, m);
    }

    // VecDeque: a queue
    let mut q = VecDeque::new();
    q.push_back("first");
    q.push_back("second");
    q.push_front("urgent");
    while let Some(job) = q.pop_front() {
        print!("{} → ", job);
    }
    println!("done");

    // BinaryHeap: largest always first
    let mut heap = BinaryHeap::from(vec![3, 9, 1, 7]);
    heap.push(5);
    print!("largest first: ");
    while let Some(x) = heap.pop() {
        print!("{} ", x);
    }
    println!();
}
