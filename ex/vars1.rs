fn main() {
    let apples = 5;            // immutable: আর বদলানো যাবে না
    println!("আপেল: {}", apples);

    let mut score = 0;         // mut: বদলানো যাবে
    println!("শুরুর স্কোর: {}", score);
    score = score + 10;
    score += 5;                // score = score + 5 এর ছোট রূপ
    println!("এখনকার স্কোর: {}", score);

    // টাইপ নিজে লিখতে চাইলে:
    let temperature: f64 = 31.5;
    let is_raining: bool = false;
    println!("তাপমাত্রা {}°, বৃষ্টি? {}", temperature, is_raining);

    let _unused = 42;          // _ দিয়ে শুরু = "ব্যবহার করব না" সতর্কবার্তা আসবে না
}
