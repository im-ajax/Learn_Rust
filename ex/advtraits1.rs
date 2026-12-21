use std::fmt;
use std::ops::Add;

// associated type: প্রতিটি impl একটাই Output বেছে নেয়
trait Shape {
    type Unit;
    fn area(&self) -> Self::Unit;
}

struct Tile(u32, u32);
impl Shape for Tile {
    type Unit = u32; // টাইলের ক্ষেত্রফল পূর্ণসংখ্যায়
    fn area(&self) -> u32 {
        self.0 * self.1
    }
}

// default type parameter: Add<Rhs = Self>; এখানে Rhs আলাদা
#[derive(Debug, Clone, Copy)]
struct Millimeters(u32);
#[derive(Debug, Clone, Copy)]
struct Meters(u32);

impl Add<Meters> for Millimeters {
    type Output = Millimeters;
    fn add(self, m: Meters) -> Millimeters {
        Millimeters(self.0 + m.0 * 1000)
    }
}

// একই নামের মেথড/ফাংশন
trait Pilot {
    fn fly(&self) -> &str;
    fn title() -> String;
}
trait Wizard {
    fn fly(&self) -> &str;
}
struct Human;
impl Pilot for Human {
    fn fly(&self) -> &str { "This is your captain speaking ✈" }
    fn title() -> String { String::from("pilot") }
}
impl Wizard for Human {
    fn fly(&self) -> &str { "Flying broom! 🧹" }
}
impl Human {
    fn fly(&self) -> &str { "*waving arms*" }
    fn title() -> String { String::from("human") }
}

// supertrait: OutlinePrint পারতে হলে Display পারতে হবে
trait OutlinePrint: fmt::Display {
    fn outline(&self) -> String {
        let s = self.to_string();
        let line = "*".repeat(s.chars().count() + 4);
        format!("{line}\n* {s} *\n{line}")
    }
}
struct Point(i32, i32);
impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.0, self.1)
    }
}
impl OutlinePrint for Point {}

fn main() {
    println!("tile: {}", Tile(3, 4).area());
    println!("{:?}", Millimeters(500) + Meters(2));

    let h = Human;
    println!("{}", h.fly()); // টাইপের নিজের মেথড আগে
    println!("{}", Pilot::fly(&h));
    println!("{}", Wizard::fly(&h));
    println!("{}", Human::title());
    // Pilot::title() লিখলে এরর: কোন টাইপের impl? self নেই বলে বোঝা যায় না
    println!("{}", <Human as Pilot>::title()); // fully qualified syntax

    println!("{}", Point(1, -3).outline());
}
