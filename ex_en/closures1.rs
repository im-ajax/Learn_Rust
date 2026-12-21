fn main() {
    // function vs closure
    fn add_fn(x: i32) -> i32 { x + 1 }
    let add_full = |x: i32| -> i32 { x + 1 };
    let add_short = |x| x + 1; // type inference
    println!("{} {} {}", add_fn(1), add_full(1), add_short(1));

    // remembering the environment
    let bonus = 10;
    let add_bonus = |x| x + bonus; // borrows bonus
    println!("{}", add_bonus(5));

    // 1. only reading (&T) → Fn
    let name = String::from("Riya");
    let greet = || println!("hi {}", name);
    greet();
    greet();
    println!("name is still mine: {}", name);

    // 2. changing (&mut T) → FnMut
    let mut count = 0;
    let mut inc = || count += 1;
    inc();
    inc();
    // println!("{}", count); // an error here: inc still borrows count; fine after inc's last use
    println!("count = {}", count);

    // 3. taking ownership and consuming → FnOnce
    let data = vec![1, 2, 3];
    let consume = move || {
        let total: i32 = data.iter().sum();
        drop(data); // data is consumed
        total
    };
    println!("sum {}", consume());
    // consume(); // error: FnOnce can be called only once
    // println!("{:?}", data); // error: data has moved

    // the type is fixed on first use
    let same = |x| x;
    let s = same(String::from("a String first"));
    // let n = same(5); // error: expected String, found integer
    println!("{}", s);

    // disjoint capture: borrows only the field it uses
    struct User { name: String, age: u32 }
    let mut u = User { name: String::from("Joy"), age: 10 };
    let show_name = || println!("name {}", u.name);
    u.age += 1; // valid! the closure only borrowed u.name
    show_name();
    println!("age {}", u.age);
}
