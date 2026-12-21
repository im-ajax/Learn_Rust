fn main() {
    let apples = 5;            // immutable: আর বদলানো যাবে না
    println!("apple: {}", apples);

    let mut score = 0;         // mut: বদলানো যাবে
    println!("starting score: {}", score);
    score = score + 10;
    score += 5;                // score = score + 5 এর ছোট রূপ
    println!("current score: {}", score);

    // টাইপ নিজে লিখতে চাইলে:
    let temperature: f64 = 31.5;
    let is_raining: bool = false;
    println!("temperature {}°, rain? {}", temperature, is_raining);

    let _unused = 42;          // _ দিয়ে শুরু = "ব্যবহার করব না" সতর্কবার্তা আসবে না
}
