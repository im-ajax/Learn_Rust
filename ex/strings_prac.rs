fn stats(s: &str) -> (usize, usize, usize) {
    (s.split_whitespace().count(), s.chars().count(), s.len())
}

fn title_case(s: &str) -> String {
    s.split_whitespace()
        .map(|w| {
            let mut c = w.chars();
            match c.next() {
                Some(f) => f.to_uppercase().collect::<String>() + c.as_str(),
                None => String::new(),
            }
        })
        .collect::<Vec<_>>()
        .join(" ")
}

fn is_palindrome(s: &str) -> bool {
    let clean: Vec<char> = s.chars().filter(|c| c.is_alphanumeric()).map(|c| c.to_ascii_lowercase()).collect();
    clean.iter().eq(clean.iter().rev())
}

fn main() {
    println!("{:?}", stats("আমি রাস্ট শিখি"));
    println!("{}", title_case("hello rust world"));
    println!("{} {}", is_palindrome("Racecar"), is_palindrome("rust"));
}
