#[derive(Debug, Clone, Copy)]
struct Point(i32, i32);           // tuple struct: নামহীন ফিল্ড

#[derive(Debug)]
struct Meters(f64);               // newtype: একটি মানকে নতুন টাইপে মোড়ানো

#[derive(Debug)]
struct Feet(f64);

#[derive(Debug)]
struct AlwaysEqual;               // unit struct: কোনো ফিল্ড নেই

fn to_meters(f: Feet) -> Meters {
    Meters(f.0 * 0.3048)
}

fn main() {
    let p = Point(3, -4);
    println!("x = {}, y = {}", p.0, p.1);
    let Point(x, y) = p;          // destructuring
    println!("{} {}", x, y);

    let height = Feet(6.0);
    let m = to_meters(height);
    println!("{:?} → {:.3} meters", Feet(6.0), m.0);
    // let wrong: Meters = Feet(3.0); // এরর: mismatched types — ভুল একক ধরা পড়ল!

    let marker = AlwaysEqual;
    println!("{:?}, size {} bytes", marker, std::mem::size_of::<AlwaysEqual>());
}
