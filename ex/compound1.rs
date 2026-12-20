fn main() {
    // ভিন্ন টাইপ একসাথে
    let student: (&str, u32, f64) = ("রহিম", 12, 4.75);

    // ডট আর ইনডেক্স দিয়ে
    println!("নাম: {}, বয়স: {}, GPA: {}", student.0, student.1, student.2);

    // Destructuring: এক লাইনে ভেঙে তিনটি ভ্যারিয়েবল
    let (name, age, gpa) = student;
    println!("{} এর বয়স {} এবং GPA {}", name, age, gpa);

    // _ দিয়ে কোনো অংশ বাদ দেওয়া
    let (_, only_age, _) = student;
    println!("শুধু বয়স: {}", only_age);

    // পুরো tuple Debug দিয়ে
    let point = (3, -2);
    println!("{:?}", point);

    // unit: খালি tuple
    let nothing: () = ();
    println!("{:?}", nothing);
}
