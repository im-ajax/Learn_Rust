use std::mem::size_of;

#[allow(dead_code)]
enum E {
    A(u8),
    B(u64),
}

fn main() {
    println!("(u8, u64, u8)          = {}", size_of::<(u8, u64, u8)>());
    println!("Option<char>           = {}  ← niche", size_of::<Option<char>>());
    println!("Option<Option<bool>>   = {}  ← niche", size_of::<Option<Option<bool>>>());
    println!("[u16; 3]               = {}", size_of::<[u16; 3]>());
    println!("enum E                 = {}", size_of::<E>());
    println!("Option<String>         = {}  ← niche", size_of::<Option<String>>());
}
