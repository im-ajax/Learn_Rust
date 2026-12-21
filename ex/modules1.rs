mod shop {
    pub mod cart {
        pub struct Item {
            pub name: String,
            price: u32, // প্রাইভেট: shop::cart-এর বাইরে দেখা যায় না
        }

        impl Item {
            pub fn new(name: &str, price: u32) -> Self {
                Item { name: name.to_string(), price }
            }
            pub fn price_with_vat(&self) -> u32 {
                super::tax::add_vat(self.price) // super = প্যারেন্ট (shop)
            }
        }

        pub fn total(items: &[Item]) -> u32 {
            items.iter().map(|i| i.price_with_vat()).sum()
        }
    }

    mod tax {
        // pub(super): শুধু shop দেখতে পারে
        pub(super) fn add_vat(p: u32) -> u32 {
            p + p * 15 / 100
        }
    }

    pub use self::cart::Item; // re-export: shop::Item নামেও পাওয়া যাবে
}

use shop::cart; // লম্বা পথ ছোট করা
use shop::Item;

fn main() {
    let items = vec![Item::new("pen", 100), cart::Item::new("notebook", 60)];
    for i in &items {
        println!("{}: {} taka", i.name, i.price_with_vat());
    }
    println!("total: {}", cart::total(&items));
    // println!("{}", items[0].price);      // এরর: field `price` is private
    // shop::tax::add_vat(5);               // এরর: module `tax` is private
}
