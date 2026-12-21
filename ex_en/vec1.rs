fn main() {
    // ways to create one
    let mut v: Vec<i32> = Vec::new();
    let w = vec![1, 2, 3];
    let zeros = vec![0; 4];
    let squares: Vec<u32> = (1..=5).map(|x| x * x).collect();
    let mut big = Vec::with_capacity(100); // room reserved up front
    big.push(1);
    println!("{:?} {:?} {:?} cap={}", w, zeros, squares, big.capacity());

    // adding and removing
    v.push(10);
    v.push(20);
    v.push(30);
    v.insert(1, 15);          // insert at index 1
    println!("{:?}", v);      // [10, 15, 20, 30]
    let last = v.pop();       // Some(30)
    let removed = v.remove(0); // 10
    println!("{:?} {} {:?}", last, removed, v);

    // reading
    println!("{} {:?} {:?}", v[0], v.get(1), v.get(99));
    println!("len={}, empty? {}, has 20? {}", v.len(), v.is_empty(), v.contains(&20));
    println!("{:?} {:?}", v.first(), v.last());

    // three ways to loop
    for x in &v { print!("{} ", x); }          // borrow to read
    println!();
    for x in &mut v { *x *= 2; }               // borrow to change
    println!("{:?}", v);
    for (i, x) in v.iter().enumerate() { print!("[{}]={} ", i, x); }
    println!();

    // sorting and filtering
    let mut nums = vec![5, 3, 8, 3, 1, 8, 9];
    nums.sort();
    nums.dedup();                              // remove adjacent duplicates
    println!("{:?}", nums);
    nums.retain(|&x| x % 2 == 1);              // keep only odd numbers
    println!("{:?}", nums);
    nums.reverse();
    println!("{:?} max {:?}", nums, nums.iter().max());

    let mut words = vec!["banana", "mango", "berry"];
    words.sort();
    println!("{}", words.join(", "));

    let mut a = vec![1, 2];
    a.extend([3, 4]);                          // append another
    println!("{:?} part: {:?}", a, &a[1..3]);
}
