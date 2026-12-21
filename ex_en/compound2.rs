fn main() {
    let marks = [85, 90, 78, 92];      // [i32; 4]
    let zeros = [0; 5];               // [0, 0, 0, 0, 0]
    let days: [&str; 3] = ["Sat", "Sun", "Mon"];

    println!("first: {}, last: {}", marks[0], marks[marks.len() - 1]);
    println!("{:?} {:?}", zeros, days);

    let mut scores = [10, 20, 30];
    scores[1] = 25;                   // with mut you can change a slot's value
    println!("{:?}", scores);

    // safe reading
    println!("{:?} {:?}", marks.get(1), marks.get(10)); // Some(90) None

    // loop over every element
    let mut sum = 0;
    for m in marks {
        sum += m;
    }
    println!("sum: {}", sum);
    println!("max: {:?}", marks.iter().max());
}
