#[derive(Debug)]
struct User {
    name: String,
    age: u32,
    active: bool,
}

fn make_user(name: String, age: u32) -> User {
    User { name, age, active: true } // field init shorthand: no need to write name: name
}

fn main() {
    let mut u1 = User {
        name: String::from("Riya"),
        age: 12,
        active: true,
    };
    println!("{} is {} years old", u1.name, u1.age);

    u1.age += 1; // all of u1 is mut, so fields can change
    println!("after the birthday: {}", u1.age);

    let u2 = make_user(String::from("Tonmoy"), 14);
    // {:?} (Debug) shows Bengali vowel signs as codes like \u{9cd}; that is Debug's rule, not a bug
    println!("{:?}", u2);   // Debug on one line
    println!("{:#?}", u2);  // nicely formatted

    // struct update syntax: the rest of the fields from u1
    let u3 = User { age: 20, ..u1 };
    println!("{} {} {}", u3.name, u3.age, u3.active);
    println!("u1.age can still be read: {}", u1.age); // age was Copy
    // println!("{}", u1.name); // error: name moved into u3
}
