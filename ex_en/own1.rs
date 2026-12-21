fn main() {
    // Move: ownership of the String moves
    let s1 = String::from("Rust");
    let s2 = s1;
    // println!("{}", s1); // error E0382: borrow of moved value: `s1`
    println!("s2 = {}", s2);

    // Clone: full copy, heap data included
    let s3 = s2.clone();
    println!("s2 = {}, s3 = {}", s2, s3);

    // Copy: small stack types are copied automatically
    let a = 10;
    let b = a;
    println!("a = {}, b = {}", a, b);

    let p1 = (1.5, 'x', true); // every part is Copy, so the tuple is Copy too
    let p2 = p1;
    println!("{:?} {:?}", p1, p2);

    // a Vec moves too
    let v1 = vec![1, 2, 3];
    let v2 = v1;
    println!("{:?}", v2);

    // drop at scope end: in reverse order
    {
        let _inner = String::from("inner");
        println!("inner block running");
    } // _inner is dropped here
    println!("block ended");
}
