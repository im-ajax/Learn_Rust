use std::fmt::Display;
use std::thread;

// T: 'static means "T holds no temporary references"
fn keep_forever<T: Display + Send + 'static>(x: T) -> thread::JoinHandle<()> {
    thread::spawn(move || println!("got in thread: {}", x))
}

fn main() {
    // &'static str: lives inside the binary forever
    let greeting: &'static str = "hello";

    // a String owns its data, so it satisfies the 'static bound
    let owned = String::from("my very own String");
    keep_forever(owned).join().unwrap();
    keep_forever(42).join().unwrap();
    keep_forever(greeting).join().unwrap();

    let local = String::from("local");
    let r = &local;
    // keep_forever(r); // error: `local` does not live long enough: r is a temporary borrow
    println!("{} (borrowing here is fine)", r);

    // Box::leak: deliberately make it live forever (careful!)
    let leaked: &'static str = Box::leak(String::from("leaked").into_boxed_str());
    keep_forever(leaked).join().unwrap();

    // scoped threads don't need 'static
    thread::scope(|s| {
        s.spawn(|| println!("borrowed right inside scope: {}", local));
    });
}
