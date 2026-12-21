fn main() {
    // different types together
    let student: (&str, u32, f64) = ("Rahim", 12, 4.75);

    // with dot and index
    println!("name: {}, age: {}, GPA: {}", student.0, student.1, student.2);

    // destructuring: split into three variables in one line
    let (name, age, gpa) = student;
    println!("{} is {} years old with GPA {}", name, age, gpa);

    // _ skips a part
    let (_, only_age, _) = student;
    println!("age only: {}", only_age);

    // the whole tuple with Debug
    let point = (3, -2);
    println!("{:?}", point);

    // unit: the empty tuple
    let nothing: () = ();
    println!("{:?}", nothing);
}
