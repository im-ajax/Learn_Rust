fn parse_age(s: &str) -> Option<u32> {
    s.trim().parse().ok()
}

fn greet(input: &str) -> String {
    // let-else: না মিললে আগেই বেরিয়ে যাও
    let Some(age) = parse_age(input) else {
        return String::from("বয়স বুঝিনি");
    };
    format!("তোমার বয়স {}", age)
}

fn main() {
    let config: Option<&str> = Some("dark");
    if let Some(theme) = config {
        println!("থিম: {}", theme);
    } else {
        println!("ডিফল্ট থিম");
    }

    println!("{}", greet("12"));
    println!("{}", greet("বারো"));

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
