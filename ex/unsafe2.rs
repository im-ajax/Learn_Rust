use std::ffi::{CStr, CString};
use std::os::raw::{c_char, c_int};

// C স্ট্যান্ডার্ড লাইব্রেরির ফাংশন (libc-তে আগে থেকেই লিংক করা)
unsafe extern "C" {
    fn abs(x: c_int) -> c_int;
    fn strlen(s: *const c_char) -> usize;
    fn atoi(s: *const c_char) -> c_int;
    safe fn rand() -> c_int; // ২০২৪: যে ফাংশন সবসময় নিরাপদ, তাকে safe চিহ্ন দেওয়া যায়
}

// C থেকে ডাকার জন্য রাস্ট ফাংশন
#[unsafe(no_mangle)]
pub extern "C" fn rust_add(a: c_int, b: c_int) -> c_int {
    a + b
}

// নিরাপদ wrapper: বাকি কোডকে আর unsafe ভাবতে হয় না
fn c_strlen(s: &str) -> usize {
    let c = CString::new(s).expect("must not contain \\0");
    // SAFETY: c একটি বৈধ, null-terminated C স্ট্রিং, আর কলের সময় বেঁচে আছে
    unsafe { strlen(c.as_ptr()) }
}

fn main() {
    println!("C abs(-42) = {}", unsafe { abs(-42) });
    println!("C strlen of a Bengali word = {} bytes", c_strlen("রাস্ট")); // ৫টি বাংলা অক্ষর = ১৫ বাইট
    let num = CString::new("123abc").unwrap();
    println!("C atoi = {}", unsafe { atoi(num.as_ptr()) });
    let _r = rand(); // safe fn — unsafe ব্লক লাগে না
    println!("rust_add (C ABI) = {}", rust_add(2, 3));

    // C স্ট্রিং থেকে রাস্ট স্ট্রিং
    let raw: &CStr = c"hello C"; // C-string literal (1.77+)
    println!("{}", raw.to_str().unwrap());
}
