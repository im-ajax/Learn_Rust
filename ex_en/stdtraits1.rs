use std::collections::HashSet;
use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq, Hash, PartialOrd, Ord)]
struct Student {
    class: u8, // the first field is compared first
    name: String,
}

impl fmt::Display for Student {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} (class {})", self.name, self.class)
    }
}

#[derive(Debug, Default)]
struct Settings {
    volume: u8,     // 0
    dark: bool,     // false
    name: String,   // ""
    level: Option<u8>, // None
}

#[derive(Debug, Clone, Copy, PartialEq)]
struct Pixel {
    x: i32,
    y: i32,
}

fn main() {
    let a = Student { class: 7, name: String::from("Riya") };
    let b = a.clone();
    // {} = Display (for humans), {:?} = Debug (for programmers; shows Bengali vowel signs as \u{..} codes)
    println!("{} | {:?}", a, b);
    println!("equal? {}", a == b);

    let mut list = vec![
        Student { class: 8, name: String::from("Amit") },
        Student { class: 6, name: String::from("Joya") },
        a.clone(),
        Student { class: 6, name: String::from("Binu") },
    ];
    list.sort(); // Ord: class first, then name
    for s in &list {
        println!("  {}", s);
    }
    println!("highest class: {}", list.iter().max().unwrap());

    let set: HashSet<Student> = list.into_iter().chain([b]).collect(); // Hash + Eq
    println!("unique students: {}", set.len());

    let s = Settings { volume: 7, ..Default::default() };
    println!("{:?}", s);
    println!("volume {}, dark {}, name [{}], level {:?}", s.volume, s.dark, s.name, s.level);

    let p = Pixel { x: 1, y: 2 };
    let q = p; // Copy: p is still usable
    println!("{:?} {:?} {}", p, q, p.to_owned() == q);
    println!("{}", a.to_string().len()); // to_string comes free with Display
}
