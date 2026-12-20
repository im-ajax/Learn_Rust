use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct User {
    name: String,
    friends: RefCell<Vec<Weak<User>>>,
}

fn user(name: &str) -> Rc<User> {
    Rc::new(User { name: name.into(), friends: RefCell::new(vec![]) })
}

fn befriend(a: &Rc<User>, b: &Rc<User>) {
    a.friends.borrow_mut().push(Rc::downgrade(b));
    b.friends.borrow_mut().push(Rc::downgrade(a));
}

fn show(u: &User) {
    let names: Vec<String> = u
        .friends
        .borrow()
        .iter()
        .map(|w| match w.upgrade() {
            Some(f) => f.name.clone(),
            None => String::from("(মুছে যাওয়া)"),
        })
        .collect();
    println!("{}-এর বন্ধু: {}", u.name, names.join(", "));
}

fn main() {
    let rina = user("রিনা");
    let joy = user("জয়");
    befriend(&rina, &joy);
    {
        let mita = user("মিতা");
        befriend(&rina, &mita);
        show(&rina);
    } // মিতা অ্যাকাউন্ট মুছল
    show(&rina);
    show(&joy);
    println!("রিনা strong={} (সাইকেল নেই ✓)", Rc::strong_count(&rina));
}
