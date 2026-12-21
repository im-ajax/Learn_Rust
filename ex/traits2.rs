use std::fmt;

trait Shape {
    fn area(&self) -> f64;
    fn name(&self) -> String {
        String::from("shape")
    }
}

struct Circle(f64);
struct Rect(f64, f64);

impl Shape for Circle {
    fn area(&self) -> f64 {
        3.14159 * self.0 * self.0
    }
    fn name(&self) -> String {
        String::from("circle")
    }
}

impl Shape for Rect {
    fn area(&self) -> f64 {
        self.0 * self.1
    }
}

// supertrait: Labeled পারতে হলে আগে Display পারতে হবে
trait Labeled: fmt::Display {
    fn label(&self) -> String {
        format!("<<{}>>", self) // Display আছে বলেই {} চলে
    }
}

struct Tag(String);
impl fmt::Display for Tag {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "#{}", self.0)
    }
}
impl Labeled for Tag {}

// associated type: প্রতিটি impl একটি Output টাইপ বেছে নেয়
trait Container {
    type Item;
    fn first(&self) -> Option<&Self::Item>;
}

struct Basket(Vec<&'static str>);
impl Container for Basket {
    type Item = &'static str;
    fn first(&self) -> Option<&Self::Item> {
        self.0.first()
    }
}

// blanket impl: Shape পারে এমন সবার জন্য Describe ফ্রি
trait Describe {
    fn describe(&self) -> String;
}
impl<T: Shape> Describe for T {
    fn describe(&self) -> String {
        format!("{} (area {:.2})", self.name(), self.area())
    }
}

fn main() {
    // dyn Trait: ভিন্ন টাইপ একই Vec-এ
    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Circle(1.0)), Box::new(Rect(2.0, 3.0)), Box::new(Circle(2.0))];
    let mut total = 0.0;
    for s in &shapes {
        println!("{}: {:.2}", s.name(), s.area()); // রানটাইমে vtable দিয়ে
        total += s.area();
    }
    println!("total: {:.2}", total);

    // &dyn দিয়েও চলে, Box লাগে না
    let r = Rect(1.0, 1.0);
    let any_shape: &dyn Shape = &r;
    println!("{}", any_shape.area());

    println!("{}", Tag(String::from("rust")).label());
    println!("{:?}", Basket(vec!["mango", "berry"]).first());
    println!("{}", Circle(3.0).describe());

    println!(
        "size: &Rect = {} bytes, &dyn Shape = {} bytes",
        std::mem::size_of::<&Rect>(),
        std::mem::size_of::<&dyn Shape>()
    );
}
