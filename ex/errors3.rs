use std::error::Error;
use std::fs;

fn read_number(path: &str) -> Result<i32, Box<dyn Error>> {
    let text = fs::read_to_string(path)?;   // io::Error
    let n: i32 = text.trim().parse()?;      // ParseIntError — দুটোই Box<dyn Error>-এ যায়
    Ok(n * 2)
}

fn main() -> Result<(), Box<dyn Error>> {
    fs::write("/tmp/num.txt", "21")?;
    println!("{}", read_number("/tmp/num.txt")?);

    match read_number("/tmp/নেই.txt") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("সমস্যা: {}", e),
    }

    fs::write("/tmp/bad.txt", "একুশ")?;
    if let Err(e) = read_number("/tmp/bad.txt") {
        println!("সমস্যা: {}", e);
    }
    Ok(()) // সব ঠিক থাকলে main Ok দেয়
}
