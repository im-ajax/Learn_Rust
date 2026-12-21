// a generic function: for any comparable type
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut big = &list[0];
    for item in list {
        if item > big {
            big = item;
        }
    }
    big
}

// a generic struct: x and y are the same type
#[derive(Debug)]
struct Point<T> {
    x: T,
    y: T,
}

// two different type parameters
#[derive(Debug)]
struct Pair<A, B> {
    first: A,
    second: B,
}

// a generic enum: Option and Result are built exactly like this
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
    // let bad = Point { x: 5, y: 4.0 }; // error: x and y must be the same type
    println!("{:?} {:?} | p1.x = {}, p2.y = {}", p1, p2, p1.x, p2.y);

    let pair = Pair { first: "age", second: 12 };
    println!("{} = {}", pair.first, pair.second);

    let a: Maybe<i32> = Maybe::Just(7);
    let b: Maybe<&str> = Maybe::Nothing;
    println!("{:?} {:?}", a, b);

    // if the type can't be inferred, tell it with the turbofish
    let n = "42".parse::<u8>().unwrap();
    let v = Vec::<i32>::with_capacity(4);
    println!("{} {}", n, v.capacity());
}
