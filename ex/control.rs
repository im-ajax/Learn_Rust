fn main() {
    let marks = 72;
    if marks >= 80 {
        println!("দারুণ! A+");
    } else if marks >= 60 {
        println!("ভালো! A");
    } else if marks >= 40 {
        println!("পাস");
    } else {
        println!("আবার চেষ্টা করো");
    }

    // if একটি expression: সরাসরি মান দেয়
    let grade = if marks >= 80 { "A+" } else if marks >= 60 { "A" } else { "B" };
    println!("গ্রেড: {}", grade);

    let temperature = 34;
    let advice = if temperature > 30 { "পানি বেশি খাও" } else { "আরামে থাকো" };
    println!("{}", advice);

    // শর্তে && ও ||
    let is_weekend = true;
    let has_homework = false;
    if is_weekend && !has_homework {
        println!("খেলার সময়!");
    }

    let n = 0;
    if n != 0 {
        println!("শূন্য নয়");
    } else {
        println!("শূন্য");
    }
}
