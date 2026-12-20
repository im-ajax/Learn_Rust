#[derive(Debug)]
struct Book {
    title: String,
    author: String,
    pages: u32,
    available: bool,
}

fn main() {
    let b1 = Book { title: String::from("পথের পাঁচালী"), author: String::from("বিভূতিভূষণ"), pages: 320, available: true };
    let mut b2 = Book { title: String::from("আরণ্যক"), author: String::from("বিভূতিভূষণ"), pages: 240, available: true };
    b2.available = false;
    let b3 = Book { title: String::from("চাঁদের পাহাড়"), pages: 180, ..b1 };
    // Debug বাংলা কার-চিহ্ন কোডে দেখায়; মানুষের জন্য {} ভালো
    println!("{:#?}\n{:#?}", b2, b3);
    println!("{}, {} পৃষ্ঠা — লেখক {} (author b3-তে moved)", b1.title, b1.pages, b3.author);
}
