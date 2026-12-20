fn main() {
    let a: i32 = 10;
    let b: i64 = 20;
    // let c = a + b;            // এরর: i32 আর i64 সরাসরি যোগ হয় না
    let c = a as i64 + b;        // স্পষ্ট রূপান্তর
    println!("c = {}", c);

    println!("{}", 3.99_f64 as i32);   // 3 (কেটে ফেলে)
    println!("{}", 300_i32 as u8);     // 44 (বিট কেটে যায়!)
    println!("{}", -1_i32 as u32);     // 4294967295
    println!("{}", 'A' as u8);         // 65
    println!("{}", 66u8 as char);      // B

    // নিরাপদ রূপান্তর: try_from ব্যর্থ হলে Err দেয়
    let ok = u8::try_from(200_i32);
    let bad = u8::try_from(300_i32);
    println!("{:?} {:?}", ok, bad.is_err());

    // from: সবসময় নিরাপদ (কখনো ডেটা হারায় না)
    let wide = i64::from(5_i32);
    println!("{}", wide);
}
