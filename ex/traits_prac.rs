trait Animal {
    fn name(&self) -> String;
    fn sound(&self) -> String;
    fn speak(&self) -> String {
        format!("{} বলে: {}", self.name(), self.sound())
    }
}

struct Dog;
struct Cat {
    name: String,
}
struct Cow;

impl Animal for Dog {
    fn name(&self) -> String { String::from("কুকুর") }
    fn sound(&self) -> String { String::from("ঘেউ ঘেউ") }
}
impl Animal for Cat {
    fn name(&self) -> String { self.name.clone() }
    fn sound(&self) -> String { String::from("মিউ") }
}
impl Animal for Cow {
    fn name(&self) -> String { String::from("গরু") }
    fn sound(&self) -> String { String::from("হাম্বা") }
    fn speak(&self) -> String { format!("{} লম্বা সুরে: {}!!!", self.name(), self.sound()) }
}

fn loudest<A: Animal>(a: &A) -> String {
    a.sound().to_uppercase() + "!!!"
}

fn main() {
    let zoo: Vec<Box<dyn Animal>> = vec![Box::new(Dog), Box::new(Cat { name: String::from("মিনি") }), Box::new(Cow)];
    for a in &zoo {
        println!("{}", a.speak());
    }
    println!("{}", loudest(&Dog));
}
