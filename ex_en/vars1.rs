fn main() {
    let apples = 5;            // immutable: can't change any more
    println!("apple: {}", apples);

    let mut score = 0;         // mut: can change
    println!("starting score: {}", score);
    score = score + 10;
    score += 5;                // short for score = score + 5
    println!("current score: {}", score);

    // if you want to write the type yourself:
    let temperature: f64 = 31.5;
    let is_raining: bool = false;
    println!("temperature {}°, rain? {}", temperature, is_raining);

    let _unused = 42;          // starting with _ = no "unused" warning
}
