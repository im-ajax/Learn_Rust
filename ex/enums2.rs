fn find_index(names: &[&str], target: &str) -> Option<usize> {
    for (i, n) in names.iter().enumerate() {
        if *n == target {
            return Some(i);
        }
    }
    None
}

fn first_even(nums: &[i32]) -> Option<i32> {
    for &n in nums {
        if n % 2 == 0 {
            return Some(n);
        }
    }
    None
}

// ? অপারেটর: None হলে সাথে সাথে None ফেরত
fn first_char_upper(s: &str) -> Option<char> {
    let c = s.chars().next()?;
    Some(c.to_ascii_uppercase())
}

fn main() {
    let names = ["আনা", "বিনু", "চম্পা"];
    match find_index(&names, "বিনু") {
        Some(i) => println!("পাওয়া গেছে {} নম্বরে", i),
        None => println!("নেই"),
    }

    if let Some(e) = first_even(&[3, 7, 8, 10]) {
        println!("প্রথম জোড়: {}", e);
    }

    let none = first_even(&[1, 3]);
    println!("{:?} {}", none, none.unwrap_or(-1));
    println!("{:?}", Some(4).map(|x| x * x));
    println!("{:?}", first_char_upper("rust"));
    println!("{:?}", first_char_upper(""));
    println!("{}", Some(3).is_some());
    let r: Result<i32, &str> = None.ok_or("মান নেই");
    if let Err(e) = r {
        println!("Err: {}", e);
    }
}
