mod library {
    pub mod books {
        #[derive(Debug)]
        pub struct Book {
            pub title: String,
            copies: u32,
        }
        impl Book {
            pub fn new(title: &str, copies: u32) -> Self {
                Book { title: title.into(), copies }
            }
            pub fn available(&self) -> bool {
                self.copies > 0
            }
        }
    }

    pub mod members {
        pub fn greet(name: &str) -> String {
            format!("স্বাগতম, {}!", super::helper(name))
        }
    }

    pub(crate) fn helper(s: &str) -> String {
        s.trim().to_string()
    }

    pub use books::Book;
}

fn main() {
    let b = library::Book::new("পথের পাঁচালী", 2);
    println!("{} পাওয়া যাবে? {}", b.title, b.available());
    println!("{}", library::members::greet("  রিনা "));
    println!("{}", library::helper("crate-এর ভেতর থেকে চলে"));
}
