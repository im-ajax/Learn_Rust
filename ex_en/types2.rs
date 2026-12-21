fn main() {
    let a: i32 = 10;
    let b: i64 = 20;
    // let c = a + b;            // error: i32 and i64 can't be added directly
    let c = a as i64 + b;        // explicit conversion
    println!("c = {}", c);

    println!("{}", 3.99_f64 as i32);   // 3 (truncates)
    println!("{}", 300_i32 as u8);     // 44 (bits are cut off!)
    println!("{}", -1_i32 as u32);     // 4294967295
    println!("{}", 'A' as u8);         // 65
    println!("{}", 66u8 as char);      // B

    // safe conversion: try_from gives Err when it fails
    let ok = u8::try_from(200_i32);
    let bad = u8::try_from(300_i32);
    println!("{:?} {:?}", ok, bad.is_err());

    // from: always safe (never loses data)
    let wide = i64::from(5_i32);
    println!("{}", wide);
}
