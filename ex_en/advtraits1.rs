use std::fmt;
use std::ops::Add;

// associated type: each impl picks exactly one Output
trait Shape {
    type Unit;
    fn area(&self) -> Self::Unit;
}

struct Tile(u32, u32);
impl Shape for Tile {
    type Unit = u32; // a tile's area in whole numbers
    fn area(&self) -> u32 {
        self.0 * self.1
    }
}

// default type parameter: Add<Rhs = Self>; here Rhs is different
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

// methods/functions with the same name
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

// supertrait: to be OutlinePrint you must be Display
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
    println!("{}", h.fly()); // the type's own method comes first
    println!("{}", Pilot::fly(&h));
    println!("{}", Wizard::fly(&h));
    println!("{}", Human::title());
    // writing Pilot::title() is an error: which type's impl? There is no self to tell
    println!("{}", <Human as Pilot>::title()); // fully qualified syntax

    println!("{}", Point(1, -3).outline());
}
