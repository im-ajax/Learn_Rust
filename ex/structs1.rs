#[derive(Debug)]
struct User {
    name: String,
    age: u32,
    active: bool,
}

fn make_user(name: String, age: u32) -> User {
    User { name, age, active: true } // field init shorthand: name: name লিখতে হয় না
}

fn main() {
    let mut u1 = User {
        name: String::from("Riya"),
        age: 12,
        active: true,
    };
    println!("{} is {} years old", u1.name, u1.age);

    u1.age += 1; // পুরো u1 mut, তাই ফিল্ড বদলানো যায়
    println!("after the birthday: {}", u1.age);

    let u2 = make_user(String::from("Tonmoy"), 14);
    // {:?} (Debug) বাংলা কার-চিহ্নকে \u{9cd} এর মতো কোডে দেখায় — এটা Debug-এর নিয়ম, ভুল নয়
    println!("{:?}", u2);   // এক লাইনে Debug
    println!("{:#?}", u2);  // সুন্দর করে

    // struct update syntax: বাকি ফিল্ড u1 থেকে
    let u3 = User { age: 20, ..u1 };
    println!("{} {} {}", u3.name, u3.age, u3.active);
    println!("u1.age can still be read: {}", u1.age); // age Copy ছিল
    // println!("{}", u1.name); // এরর: name u3-তে moved
}
