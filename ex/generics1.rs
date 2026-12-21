// একটি জেনেরিক ফাংশন: যেকোনো তুলনাযোগ্য টাইপের জন্য
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut big = &list[0];
    for item in list {
        if item > big {
            big = item;
        }
    }
    big
}

// জেনেরিক struct: x আর y একই টাইপ
#[derive(Debug)]
struct Point<T> {
    x: T,
    y: T,
}

// দুটি আলাদা টাইপ প্যারামিটার
#[derive(Debug)]
struct Pair<A, B> {
    first: A,
    second: B,
}

// জেনেরিক enum — Option আর Result ঠিক এভাবেই বানানো
#[derive(Debug)]
enum Maybe<T> {
    Just(T),
    Nothing,
}

fn main() {
    println!("{}", largest(&[34, 50, 25, 100, 65]));
    println!("{}", largest(&[1.5, 0.2, 9.9]));
    println!("{}", largest(&['x', 'b', 'a']));
    println!("{}", largest(&["mango", "berry", "banana"]));

    let p1 = Point { x: 5, y: 10 };
    let p2 = Point { x: 1.5, y: 4.0 };
    // let bad = Point { x: 5, y: 4.0 }; // এরর: x আর y একই টাইপ হতে হবে
    println!("{:?} {:?} | p1.x = {}, p2.y = {}", p1, p2, p1.x, p2.y);

    let pair = Pair { first: "age", second: 12 };
    println!("{} = {}", pair.first, pair.second);

    let a: Maybe<i32> = Maybe::Just(7);
    let b: Maybe<&str> = Maybe::Nothing;
    println!("{:?} {:?}", a, b);

    // টাইপ নিজে না বুঝলে turbofish দিয়ে বলে দিন
    let n = "42".parse::<u8>().unwrap();
    let v = Vec::<i32>::with_capacity(4);
    println!("{} {}", n, v.capacity());
}
