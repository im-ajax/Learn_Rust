trait Animal {
    fn name(&self) -> String;
    fn sound(&self) -> String;
    fn speak(&self) -> String {
        format!("{} says: {}", self.name(), self.sound())
    }
}

struct Dog;
struct Cat {
    name: String,
}
struct Cow;

impl Animal for Dog {
    fn name(&self) -> String { String::from("dog") }
    fn sound(&self) -> String { String::from("woof woof") }
}
impl Animal for Cat {
    fn name(&self) -> String { self.name.clone() }
    fn sound(&self) -> String { String::from("meow") }
}
impl Animal for Cow {
    fn name(&self) -> String { String::from("cow") }
    fn sound(&self) -> String { String::from("moo") }
    fn speak(&self) -> String { format!("{} in a long voice: {}!!!", self.name(), self.sound()) }
}

fn loudest<A: Animal>(a: &A) -> String {
    a.sound().to_uppercase() + "!!!"
}

fn main() {
    let zoo: Vec<Box<dyn Animal>> = vec![Box::new(Dog), Box::new(Cat { name: String::from("Mini") }), Box::new(Cow)];
    for a in &zoo {
        println!("{}", a.speak());
    }
    println!("{}", loudest(&Dog));
}
