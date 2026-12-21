use std::cell::{Cell, RefCell};
use std::rc::Rc;

// Cell: &self দিয়েও কাউন্টার বাড়ানো
struct Page {
    title: String,
    views: Cell<u32>,
}

impl Page {
    fn visit(&self) {
        // &self, তবুও বদলাচ্ছি!
        self.views.set(self.views.get() + 1);
    }
}

// RefCell: টেস্টের জন্য একটি mock logger
trait Logger {
    fn log(&self, msg: &str);
}

struct MemLogger {
    lines: RefCell<Vec<String>>,
}

impl Logger for MemLogger {
    fn log(&self, msg: &str) {
        // trait চায় &self, কিন্তু আমাদের Vec-এ push করতে হবে
        self.lines.borrow_mut().push(msg.to_string());
    }
}

#[derive(Debug)]
struct Account {
    owner: String,
    balance: i64,
}

fn main() {
    let p = Page { title: String::from("home"), views: Cell::new(0) };
    p.visit();
    p.visit();
    p.visit();
    println!("page {} viewed {} times", p.title, p.views.get());

    let logger = MemLogger { lines: RefCell::new(vec![]) };
    logger.log("start");
    logger.log("done");
    println!("log: {}", logger.lines.borrow().join(" → "));

    // Rc<RefCell<T>>: একাধিক মালিক, আর সবাই বদলাতে পারে
    let shared = Rc::new(RefCell::new(Account { owner: String::from("Mita"), balance: 100 }));
    let mom = Rc::clone(&shared);
    let dad = Rc::clone(&shared);
    mom.borrow_mut().balance += 50;
    dad.borrow_mut().balance += 20;
    {
        let acc = shared.borrow();
        println!("{}'s balance: {}", acc.owner, acc.balance);
    } // acc guard এখানে ফেরত যায়

    // রানটাইম নিয়ম ভাঙলে কী হয়? আগে try_ দিয়ে নিরাপদে দেখি
    let cell = RefCell::new(5);
    let r1 = cell.borrow();
    let r2 = cell.borrow(); // অনেকজন পড়তে পারে ✓
    println!("two readers: {} {}", r1, r2);
    match cell.try_borrow_mut() {
        Ok(_) => println!("write succeeded"),
        Err(e) => println!("could not write: {}", e),
    }
    drop(r1);
    drop(r2);
    *cell.borrow_mut() += 1; // এখন ঠিক আছে
    println!("new value {}", cell.borrow());

    // এটা panic করবে: already borrowed
    let result = std::panic::catch_unwind(|| {
        let c = RefCell::new(vec![1]);
        let _reader = c.borrow();
        c.borrow_mut().push(2); // 💥
    });
    println!("did it panic? {}", result.is_err());
}
