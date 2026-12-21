use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum AppError {
    Empty,
    BadNumber(ParseIntError),
    TooBig(i64),
}

// মানুষের জন্য সুন্দর বার্তা
impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            AppError::Empty => write!(f, "empty input"),
            AppError::BadNumber(e) => write!(f, "not a number: {}", e),
            AppError::TooBig(n) => write!(f, "{} is too big (max 1000)", n),
        }
    }
}

impl std::error::Error for AppError {}

// From: ? নিজে থেকেই ParseIntError কে AppError বানাবে
impl From<ParseIntError> for AppError {
    fn from(e: ParseIntError) -> Self {
        AppError::BadNumber(e)
    }
}

fn parse_score(input: &str) -> Result<i64, AppError> {
    let s = input.trim();
    if s.is_empty() {
        return Err(AppError::Empty);
    }
    let n: i64 = s.parse()?; // ব্যর্থ হলে From দিয়ে রূপান্তর হয়ে ফেরত
    if n > 1000 {
        return Err(AppError::TooBig(n));
    }
    Ok(n)
}

fn total(inputs: &[&str]) -> Result<i64, AppError> {
    let mut sum = 0;
    for i in inputs {
        sum += parse_score(i)?; // প্রথম এররেই থামবে
    }
    Ok(sum)
}

fn main() {
    for inp in ["42", "", "abc", "5000"] {
        match parse_score(inp) {
            Ok(n) => println!("'{}' → {}", inp, n),
            Err(e) => println!("'{}' → error: {}", inp, e),
        }
    }
    for list in [["10", "20", "30"], ["10", "x", "30"]] {
        match total(&list) {
            Ok(n) => println!("total {}", n),
            Err(e) => println!("total stopped: {}", e),
        }
    }
}
