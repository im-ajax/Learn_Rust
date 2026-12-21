mod shop {
    pub mod cart {
        pub struct Item {
            pub name: String,
            price: u32, // private: not visible outside shop::cart
        }

        impl Item {
            pub fn new(name: &str, price: u32) -> Self {
                Item { name: name.to_string(), price }
            }
            pub fn price_with_vat(&self) -> u32 {
                super::tax::add_vat(self.price) // super = the parent (shop)
            }
        }

        pub fn total(items: &[Item]) -> u32 {
            items.iter().map(|i| i.price_with_vat()).sum()
        }
    }

    mod tax {
        // pub(super): only shop can see it
        pub(super) fn add_vat(p: u32) -> u32 {
            p + p * 15 / 100
        }
    }

    pub use self::cart::Item; // re-export: also available as shop::Item
}

use shop::cart; // shorten a long path
use shop::Item;

fn main() {
    let items = vec![Item::new("pen", 100), cart::Item::new("notebook", 60)];
    for i in &items {
        println!("{}: {} taka", i.name, i.price_with_vat());
    }
    println!("total: {}", cart::total(&items));
    // println!("{}", items[0].price);      // error: field `price` is private
    // shop::tax::add_vat(5);               // error: module `tax` is private
}
