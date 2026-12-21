fn bump(count: &mut i32) {
    *count += 1; // * = রেফারেন্সের পেছনের আসল মানে পৌঁছাও
}

fn main() {
    let mut score = 10;
    bump(&mut score);
    bump(&mut score);
    println!("score = {}", score); // 12

    let x = 5;
    let r = &x;
    println!("{} {}", *r + 1, r == &5); // তুলনায় দুই দিকেই রেফারেন্স

    // মেথড কলে স্বয়ংক্রিয় ডিরেফ
    let name = String::from("river");
    let rn = &name;
    let rrn = &rn;              // রেফারেন্সের রেফারেন্স
    println!("{} bytes", rrn.len()); // .len() নিজে থেকেই ডিরেফ করে

    // iter_mut দিয়ে প্রতিটি উপাদান বদলানো
    let mut nums = vec![1, 2, 3];
    for n in nums.iter_mut() {
        *n *= 10;
    }
    println!("{:?}", nums);
}
