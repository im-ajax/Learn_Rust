use std::ffi::{CStr, CString};
use std::os::raw::{c_char, c_int};

// functions from the C standard library (libc is already linked)
unsafe extern "C" {
    fn abs(x: c_int) -> c_int;
    fn strlen(s: *const c_char) -> usize;
    fn atoi(s: *const c_char) -> c_int;
    safe fn rand() -> c_int; // 2024: a function that is always safe can be marked safe
}

// a Rust function for C to call
#[unsafe(no_mangle)]
pub extern "C" fn rust_add(a: c_int, b: c_int) -> c_int {
    a + b
}

// a safe wrapper: the rest of the code never has to think about unsafe
fn c_strlen(s: &str) -> usize {
    let c = CString::new(s).expect("must not contain \\0");
    // SAFETY: c is a valid, null-terminated C string and alive during the call
    unsafe { strlen(c.as_ptr()) }
}

fn main() {
    println!("C abs(-42) = {}", unsafe { abs(-42) });
    println!("C strlen of a Bengali word = {} bytes", c_strlen("রাস্ট")); // 5 Bengali letters = 15 bytes
    let num = CString::new("123abc").unwrap();
    println!("C atoi = {}", unsafe { atoi(num.as_ptr()) });
    let _r = rand(); // safe fn: no unsafe block needed
    println!("rust_add (C ABI) = {}", rust_add(2, 3));

    // from a C string to a Rust string
    let raw: &CStr = c"hello C"; // C-string literal (1.77+)
    println!("{}", raw.to_str().unwrap());
}
