use std::slice;

// নিরাপদ ফাংশন, ভেতরে ছোট্ট unsafe কেন্দ্র
fn my_split_at_mut(v: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = v.len();
    let ptr = v.as_mut_ptr();
    assert!(mid <= len, "mid out of bounds");
    // SAFETY: mid <= len যাচাই করা হয়েছে, তাই দুটি অংশ বৈধ মেমরিতে এবং একে অপরকে ছোঁয় না।
    // ptr একটি বৈধ &mut [i32] থেকে এসেছে, আর ফেরত lifetime ইনপুটের সাথে বাঁধা।
    unsafe { (slice::from_raw_parts_mut(ptr, mid), slice::from_raw_parts_mut(ptr.add(mid), len - mid)) }
}

/// # Safety
/// `p` অবশ্যই একটি বৈধ, aligned, initialize করা i32-কে নির্দেশ করবে।
unsafe fn read_twice(p: *const i32) -> i32 {
    // SAFETY: ডাকার জন্য ফাংশনের শর্ত মেনে চলা কলারের দায়িত্ব
    unsafe { *p + *p }
}

union IntOrFloat {
    i: u32,
    f: f32,
}

fn main() {
    // raw pointer বানানো নিরাপদ, dereference করা unsafe
    let mut num = 5;
    let r1 = &raw const num; // *const i32
    let r2 = &raw mut num;   // *mut i32
    unsafe {
        *r2 += 1;
        println!("r1 = {}, r2 = {}", *r1, *r2);
    }

    // ঠিকানা থেকে pointer — dereference করলে UB! (তাই করছি না)
    let addr = 0x12345usize;
    let _danger = addr as *const i32;
    println!("made a pointer, but did not dereference it: {:?}", _danger);

    let x = 21;
    println!("read_twice = {}", unsafe { read_twice(&x) });

    let mut v = vec![1, 2, 3, 4, 5, 6];
    let (a, b) = my_split_at_mut(&mut v, 3);
    a[0] = 100;
    b[0] = 400;
    println!("{:?}", v);
    // std-এর আসল split_at_mut-ও ঠিক এভাবেই লেখা
    let (left, right) = v.split_at_mut(2);
    std::mem::swap(&mut left[0], &mut right[0]);
    println!("{:?}", v);

    // union: একই বাইট দুভাবে দেখা
    let u = IntOrFloat { f: 1.0 };
    println!("bits of 1.0f32: {:#x}", unsafe { u.i });
    // let bad = u.f; // এরর E0133: union-এর ফিল্ড পড়া unsafe (বানানো/লেখা নিরাপদ)

    // নিরাপদ বিকল্প প্রায়ই আছে!
    println!("{:#x}", 1.0f32.to_bits());
}
