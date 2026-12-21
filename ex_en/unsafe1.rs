use std::slice;

// a safe function with a tiny unsafe core
fn my_split_at_mut(v: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = v.len();
    let ptr = v.as_mut_ptr();
    assert!(mid <= len, "mid out of bounds");
    // SAFETY: mid <= len was checked, so both parts are valid memory and do not overlap.
    // ptr came from a valid &mut [i32], and the returned lifetime is tied to the input.
    unsafe { (slice::from_raw_parts_mut(ptr, mid), slice::from_raw_parts_mut(ptr.add(mid), len - mid)) }
}

/// # Safety
/// `p` must point to a valid, aligned, initialized i32.
unsafe fn read_twice(p: *const i32) -> i32 {
    // SAFETY: meeting the function's contract is the caller's job
    unsafe { *p + *p }
}

union IntOrFloat {
    i: u32,
    f: f32,
}

fn main() {
    // making a raw pointer is safe, dereferencing it is unsafe
    let mut num = 5;
    let r1 = &raw const num; // *const i32
    let r2 = &raw mut num;   // *mut i32
    unsafe {
        *r2 += 1;
        println!("r1 = {}, r2 = {}", *r1, *r2);
    }

    // a pointer from an address: dereferencing it is UB! (so we don't)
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
    // std's real split_at_mut is written exactly like this
    let (left, right) = v.split_at_mut(2);
    std::mem::swap(&mut left[0], &mut right[0]);
    println!("{:?}", v);

    // union: the same bytes seen two ways
    let u = IntOrFloat { f: 1.0 };
    println!("bits of 1.0f32: {:#x}", unsafe { u.i });
    // let bad = u.f; // error E0133: reading a union field is unsafe (creating/writing is safe)

    // there is often a safe alternative!
    println!("{:#x}", 1.0f32.to_bits());
}
