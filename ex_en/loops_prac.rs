fn main() {
    for i in 1..=30 {
        if i % 15 == 0 {
            print!("FizzBuzz ");
        } else if i % 3 == 0 {
            print!("Fizz ");
        } else if i % 5 == 0 {
            print!("Buzz ");
        } else {
            print!("{} ", i);
        }
    }
    println!("\n");
    for row in 1..=5 {
        for col in 1..=5 {
            print!("{:>4}", row * col);
        }
        println!();
    }
}
