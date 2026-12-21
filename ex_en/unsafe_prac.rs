use std::slice;

fn swap_halves(v: &mut [i32]) {
    let mid = v.len() / 2;
    let (a, b) = v.split_at_mut(mid);
    a.swap_with_slice(b);
}

/// # Safety
/// `mid` must not be greater than `v.len()`.
unsafe fn my_split_at_mut(v: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = v.len();
    let p = v.as_mut_ptr();
    // SAFETY: the caller guarantees mid <= len; so [0, mid) and [mid, len) are separate valid parts.
    unsafe { (slice::from_raw_parts_mut(p, mid), slice::from_raw_parts_mut(p.add(mid), len - mid)) }
}

fn main() {
    let mut v = vec![1, 2, 3, 4, 5, 6];
    swap_halves(&mut v);
    println!("safe: {:?}", v);

    let mut w = vec![1, 2, 3, 4, 5, 6];
    let mid = w.len() / 2;
    // SAFETY: mid = len/2 <= len
    let (a, b) = unsafe { my_split_at_mut(&mut w, mid) };
    a.swap_with_slice(b);
    println!("unsafe version: {:?}", w);
}
