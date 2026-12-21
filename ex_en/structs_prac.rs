#[derive(Debug)]
struct Book {
    title: String,
    author: String,
    pages: u32,
    available: bool,
}

fn main() {
    let b1 = Book { title: String::from("Pather Panchali"), author: String::from("Bibhutibhushan"), pages: 320, available: true };
    let mut b2 = Book { title: String::from("Aranyak"), author: String::from("Bibhutibhushan"), pages: 240, available: true };
    b2.available = false;
    let b3 = Book { title: String::from("Mountain of the Moon"), pages: 180, ..b1 };
    // Debug shows Bengali vowel signs as escape codes; {} is better for humans
    println!("{:#?}\n{:#?}", b2, b3);
    println!("{}, {} pages — by {} (author moved into b3)", b1.title, b1.pages, b3.author);
}
