fn main() {
    // তৈরির নানা উপায়
    let mut v: Vec<i32> = Vec::new();
    let w = vec![1, 2, 3];
    let zeros = vec![0; 4];
    let squares: Vec<u32> = (1..=5).map(|x| x * x).collect();
    let mut big = Vec::with_capacity(100); // আগে থেকেই জায়গা
    big.push(1);
    println!("{:?} {:?} {:?} cap={}", w, zeros, squares, big.capacity());

    // যোগ আর তোলা
    v.push(10);
    v.push(20);
    v.push(30);
    v.insert(1, 15);          // ইনডেক্স ১-এ ঢোকাও
    println!("{:?}", v);      // [10, 15, 20, 30]
    let last = v.pop();       // Some(30)
    let removed = v.remove(0); // 10
    println!("{:?} {} {:?}", last, removed, v);

    // পড়া
    println!("{} {:?} {:?}", v[0], v.get(1), v.get(99));
    println!("len={}, empty? {}, has 20? {}", v.len(), v.is_empty(), v.contains(&20));
    println!("{:?} {:?}", v.first(), v.last());

    // ঘোরা: তিনভাবে
    for x in &v { print!("{} ", x); }          // ধার নিয়ে পড়া
    println!();
    for x in &mut v { *x *= 2; }               // ধার নিয়ে বদলানো
    println!("{:?}", v);
    for (i, x) in v.iter().enumerate() { print!("[{}]={} ", i, x); }
    println!();

    // সাজানো, ছাঁকা
    let mut nums = vec![5, 3, 8, 3, 1, 8, 9];
    nums.sort();
    nums.dedup();                              // পাশাপাশি ডুপ্লিকেট সরাও
    println!("{:?}", nums);
    nums.retain(|&x| x % 2 == 1);              // শুধু বিজোড় রাখো
    println!("{:?}", nums);
    nums.reverse();
    println!("{:?} max {:?}", nums, nums.iter().max());

    let mut words = vec!["banana", "mango", "berry"];
    words.sort();
    println!("{}", words.join(", "));

    let mut a = vec![1, 2];
    a.extend([3, 4]);                          // আরেকটা যোগ
    println!("{:?} part: {:?}", a, &a[1..3]);
}
