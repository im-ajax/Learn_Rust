fn main() {
    // Move: String-এর মালিকানা সরে যায়
    let s1 = String::from("Rust");
    let s2 = s1;
    // println!("{}", s1); // এরর E0382: borrow of moved value: `s1`
    println!("s2 = {}", s2);

    // Clone: Heap ডেটাসহ পুরো কপি
    let s3 = s2.clone();
    println!("s2 = {}, s3 = {}", s2, s3);

    // Copy: ছোট Stack টাইপ নিজে থেকেই কপি হয়
    let a = 10;
    let b = a;
    println!("a = {}, b = {}", a, b);

    let p1 = (1.5, 'x', true); // সব অংশ Copy, তাই tuple-ও Copy
    let p2 = p1;
    println!("{:?} {:?}", p1, p2);

    // Vec-ও Move হয়
    let v1 = vec![1, 2, 3];
    let v2 = v1;
    println!("{:?}", v2);

    // স্কোপ শেষে drop: ক্রম উল্টো
    {
        let _inner = String::from("inner");
        println!("inner block running");
    } // এখানে _inner drop হলো
    println!("block ended");
}
