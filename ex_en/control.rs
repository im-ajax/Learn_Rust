fn main() {
    let marks = 72;
    if marks >= 80 {
        println!("Excellent! A+");
    } else if marks >= 60 {
        println!("Good! A");
    } else if marks >= 40 {
        println!("pass");
    } else {
        println!("try again");
    }

    // if is an expression: it gives a value directly
    let grade = if marks >= 80 { "A+" } else if marks >= 60 { "A" } else { "B" };
    println!("grade: {}", grade);

    let temperature = 34;
    let advice = if temperature > 30 { "drink more water" } else { "stay comfortable" };
    println!("{}", advice);

    // && and || in conditions
    let is_weekend = true;
    let has_homework = false;
    if is_weekend && !has_homework {
        println!("time to play!");
    }

    let n = 0;
    if n != 0 {
        println!("not zero");
    } else {
        println!("zero");
    }
}
