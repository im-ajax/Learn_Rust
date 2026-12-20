fn main() {
    let marks = [85, 90, 78, 92];      // [i32; 4]
    let zeros = [0; 5];               // [0, 0, 0, 0, 0]
    let days: [&str; 3] = ["শনি", "রবি", "সোম"];

    println!("প্রথম: {}, শেষ: {}", marks[0], marks[marks.len() - 1]);
    println!("{:?} {:?}", zeros, days);

    let mut scores = [10, 20, 30];
    scores[1] = 25;                   // mut হলে খোপের মান বদলানো যায়
    println!("{:?}", scores);

    // নিরাপদ পড়া
    println!("{:?} {:?}", marks.get(1), marks.get(10)); // Some(90) None

    // সব উপাদানের ওপর ঘোরা
    let mut sum = 0;
    for m in marks {
        sum += m;
    }
    println!("যোগফল: {}", sum);
    println!("সর্বোচ্চ: {:?}", marks.iter().max());
}
