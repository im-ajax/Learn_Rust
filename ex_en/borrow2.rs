fn bump(count: &mut i32) {
    *count += 1; // * = reach the real value behind the reference
}

fn main() {
    let mut score = 10;
    bump(&mut score);
    bump(&mut score);
    println!("score = {}", score); // 12

    let x = 5;
    let r = &x;
    println!("{} {}", *r + 1, r == &5); // references on both sides of the comparison

    // automatic deref in method calls
    let name = String::from("river");
    let rn = &name;
    let rrn = &rn;              // a reference to a reference
    println!("{} bytes", rrn.len()); // .len() dereferences by itself

    // change every element with iter_mut
    let mut nums = vec![1, 2, 3];
    for n in nums.iter_mut() {
        *n *= 10;
    }
    println!("{:?}", nums);
}
