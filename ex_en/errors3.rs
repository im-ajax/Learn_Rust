use std::error::Error;
use std::fs;

fn read_number(path: &str) -> Result<i32, Box<dyn Error>> {
    let text = fs::read_to_string(path)?;   // io::Error
    let n: i32 = text.trim().parse()?;      // ParseIntError: both go into Box<dyn Error>
    Ok(n * 2)
}

fn main() -> Result<(), Box<dyn Error>> {
    fs::write("/tmp/num.txt", "21")?;
    println!("{}", read_number("/tmp/num.txt")?);

    match read_number("/tmp/missing.txt") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("problem: {}", e),
    }

    fs::write("/tmp/bad.txt", "twenty-one")?;
    if let Err(e) = read_number("/tmp/bad.txt") {
        println!("problem: {}", e);
    }
    Ok(()) // if all goes well, main returns Ok
}
