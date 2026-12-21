use std::mem::{align_of, size_of};

#[allow(dead_code)]
struct Mixed {
    a: u8,
    b: u32,
    c: u8,
}

#[allow(dead_code)]
#[repr(C)]
struct MixedC {
    a: u8,
    b: u32,
    c: u8,
}

fn main() {
    println!("--- primitive types: size / alignment ---");
    println!("u8   {} / {}", size_of::<u8>(), align_of::<u8>());
    println!("u16  {} / {}", size_of::<u16>(), align_of::<u16>());
    println!("u32  {} / {}", size_of::<u32>(), align_of::<u32>());
    println!("u64  {} / {}", size_of::<u64>(), align_of::<u64>());
    println!("u128 {} / {}", size_of::<u128>(), align_of::<u128>());
    println!("usize {}, bool {}, char {}, f64 {}", size_of::<usize>(), size_of::<bool>(), size_of::<char>(), size_of::<f64>());

    println!("--- compound ---");
    println!("[u32; 5]       {}", size_of::<[u32; 5]>());
    println!("(u8, u32)      {}", size_of::<(u8, u32)>());
    println!("Mixed (Rust)   {}", size_of::<Mixed>());
    println!("MixedC (C)     {}", size_of::<MixedC>());

    println!("--- pointers & collections ---");
    println!("&u8 {}, &[u8] {}, &str {}", size_of::<&u8>(), size_of::<&[u8]>(), size_of::<&str>());
    println!("Box<u64> {}, String {}, Vec<u8> {}", size_of::<Box<u64>>(), size_of::<String>(), size_of::<Vec<u8>>());

    // a String is always 24 bytes, however much text it holds
    let short = String::from("k");
    let long = "k".repeat(1000);
    println!("String is 24 bytes: {} {} | on the heap: {} and {} bytes", size_of_val(&short), size_of_val(&long), short.len(), long.len());
}
