fn main() {
    // ফাংশন বনাম closure
    fn add_fn(x: i32) -> i32 { x + 1 }
    let add_full = |x: i32| -> i32 { x + 1 };
    let add_short = |x| x + 1; // টাইপ অনুমান
    println!("{} {} {}", add_fn(1), add_full(1), add_short(1));

    // পরিবেশ মনে রাখা
    let bonus = 10;
    let add_bonus = |x| x + bonus; // bonus ধার নেয়
    println!("{}", add_bonus(5));

    // ১. শুধু পড়া (&T) → Fn
    let name = String::from("Riya");
    let greet = || println!("hi {}", name);
    greet();
    greet();
    println!("name is still mine: {}", name);

    // ২. বদলানো (&mut T) → FnMut
    let mut count = 0;
    let mut inc = || count += 1;
    inc();
    inc();
    // println!("{}", count); // এখানে এরর হত, inc এখনো count ধার নিয়ে আছে — inc শেষ ব্যবহারের পরে ঠিক
    println!("count = {}", count);

    // ৩. মালিকানা নিয়ে খরচ করা → FnOnce
    let data = vec![1, 2, 3];
    let consume = move || {
        let total: i32 = data.iter().sum();
        drop(data); // data খরচ
        total
    };
    println!("sum {}", consume());
    // consume(); // এরর: FnOnce একবারই ডাকা যায়
    // println!("{:?}", data); // এরর: data move হয়ে গেছে

    // প্রথম ব্যবহারে টাইপ ঠিক হয়ে যায়
    let same = |x| x;
    let s = same(String::from("a String first"));
    // let n = same(5); // এরর: expected String, found integer
    println!("{}", s);

    // disjoint capture: শুধু ব্যবহৃত ফিল্ড ধার নেয়
    struct User { name: String, age: u32 }
    let mut u = User { name: String::from("Joy"), age: 10 };
    let show_name = || println!("name {}", u.name);
    u.age += 1; // বৈধ! closure শুধু u.name ধার নিয়েছে
    show_name();
    println!("age {}", u.age);
}
