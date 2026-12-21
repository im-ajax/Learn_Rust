fn main() {
    // integers: written many ways
    let million = 1_000_000;      // i32 (default)
    let big: u64 = 18_000_000_000;
    let hex = 0xff;               // 255
    let bin = 0b1010;             // 10
    let byte = b'A';              // 65 (u8)
    let small = 57u8;             // with the type written out
    println!("{} {} {} {} {} {}", million, big, hex, bin, byte, small);
    println!("i32 range: {} to {}", i32::MIN, i32::MAX);
    println!("u8 range: {} to {}", u8::MIN, u8::MAX);

    // decimals
    let pi = 3.14159;             // f64
    let half: f32 = 0.5;
    println!("{} {}", pi, half);
    println!("0.1 + 0.2 = {}", 0.1 + 0.2);             // 0.30000000000000004
    println!("equal? {}", 0.1 + 0.2 == 0.3);           // false!
    println!("approximately equal? {}", ((0.1_f64 + 0.2) - 0.3).abs() < 1e-9);

    // integer division drops the decimals
    println!("7 / 2 = {}, 7.0 / 2.0 = {}", 7 / 2, 7.0 / 2.0);

    // bool and char
    let ok = true;
    let letter = 'অ';
    let crab = '🦀';
    println!("{} {} {}", ok, letter, crab);
    println!("size of char: {} bytes", std::mem::size_of::<char>());

    // safe arithmetic
    let x: u8 = 250;
    println!("{:?} {} {}", x.checked_add(10), x.wrapping_add(10), x.saturating_add(10));
}
