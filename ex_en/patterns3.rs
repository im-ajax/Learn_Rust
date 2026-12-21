fn parse_age(s: &str) -> Option<u32> {
    s.trim().parse().ok()
}

fn greet(input: &str) -> String {
    // let-else: leave early if it doesn't match
    let Some(age) = parse_age(input) else {
        return String::from("could not understand the age");
    };
    format!("you are {}", age)
}

fn main() {
    let config: Option<&str> = Some("dark");
    if let Some(theme) = config {
        println!("theme: {}", theme);
    } else {
        println!("default theme");
    }

    println!("{}", greet("12"));
    println!("{}", greet("twelve"));

    let mut stack = vec![1, 2, 3];
    while let Some(top) = stack.pop() {
        print!("{} ", top);
    }
    println!();

    let c = 'g';
    println!("{}", matches!(c, 'a'..='z'));
    let n = Some(42);
    println!("{}", matches!(n, Some(x) if x > 40));
}
