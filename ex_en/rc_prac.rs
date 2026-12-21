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
            None => String::from("(deleted)"),
        })
        .collect();
    println!("{}'s friends: {}", u.name, names.join(", "));
}

fn main() {
    let rina = user("Rina");
    let joy = user("Joy");
    befriend(&rina, &joy);
    {
        let mita = user("Mita");
        befriend(&rina, &mita);
        show(&rina);
    } // Mita deleted her account
    show(&rina);
    show(&joy);
    println!("Rina strong={} (no cycle ✓)", Rc::strong_count(&rina));
}
