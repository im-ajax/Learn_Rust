fn first_word(s: &str) -> &str {
    match s.find(' ') {
        Some(i) => &s[..i],
        None => s,
    }
}

fn middle(v: &[i32]) -> &[i32] {
    if v.len() < 2 {
        &[]
    } else {
        &v[1..v.len() - 1]
    }
}

fn main() {
    println!("{}", first_word("My Golden Bengal"));
    println!("{:?}", middle(&[1, 2, 3, 4, 5]));
    println!("{:?}", middle(&[7]));
}
