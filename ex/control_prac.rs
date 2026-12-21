fn is_leap(year: u32) -> bool {
    if year % 400 == 0 {
        true
    } else if year % 100 == 0 {
        false
    } else {
        year % 4 == 0
    }
}

fn main() {
    for y in [2000, 1900, 2024, 2026] {
        println!("{} leap year? {}", y, is_leap(y));
    }
}
