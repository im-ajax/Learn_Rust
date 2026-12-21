fn main() {
    // ভিন্ন টাইপ একসাথে
    let student: (&str, u32, f64) = ("Rahim", 12, 4.75);

    // ডট আর ইনডেক্স দিয়ে
    println!("name: {}, age: {}, GPA: {}", student.0, student.1, student.2);

    // Destructuring: এক লাইনে ভেঙে তিনটি ভ্যারিয়েবল
    let (name, age, gpa) = student;
    println!("{} is {} years old with GPA {}", name, age, gpa);

    // _ দিয়ে কোনো অংশ বাদ দেওয়া
    let (_, only_age, _) = student;
    println!("age only: {}", only_age);

    // পুরো tuple Debug দিয়ে
    let point = (3, -2);
    println!("{:?}", point);

    // unit: খালি tuple
    let nothing: () = ();
    println!("{:?}", nothing);
}
