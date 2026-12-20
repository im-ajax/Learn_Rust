fn add_exclamation(s: &mut String) {
    s.push('!');
}

fn count_vowels(s: &str) -> usize {
    s.chars().filter(|c| "aeiouAEIOU".contains(*c)).count()
}

fn double_all(v: &mut Vec<i32>) {
    for x in v.iter_mut() {
        *x *= 2;
    }
}

fn main() {
    let mut msg = String::from("Learning Rust is fun");
    println!("স্বরবর্ণ: {}", count_vowels(&msg));
    add_exclamation(&mut msg);
    println!("{}", msg);

    let mut v = vec![1, 5, 10];
    double_all(&mut v);
    println!("{:?}", v);
}
