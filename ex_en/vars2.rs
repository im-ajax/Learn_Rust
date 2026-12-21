fn main() {
    // shadowing: transform data step by step without inventing new names
    let spaces = "   ";             // text (&str)
    let spaces = spaces.len();      // a number now (usize)
    println!("{} spaces", spaces);

    let input = "42";
    let input: i32 = input.parse().unwrap();
    let input = input * 2;
    println!("input = {}", input);  // 84

    let y = 1;
    {
        let y = y * 10;             // only in this block
        println!("inside y = {}", y);
    }
    println!("outside y = {}", y);
}
