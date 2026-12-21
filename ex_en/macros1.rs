// 1. the simplest: no input
macro_rules! hello {
    () => {
        println!("hello macro!")
    };
}

// 2. several rules (like match, top to bottom)
macro_rules! area {
    (square $s:expr) => {
        $s * $s
    };
    (rect $w:expr, $h:expr) => {
        $w * $h
    };
    (circle $r:expr) => {
        3.14159 * ($r as f64) * ($r as f64)
    };
}

// 3. Repetition: our own vec!
macro_rules! my_vec {
    ( $( $x:expr ),* $(,)? ) => {{
        let mut v = Vec::new();
        $( v.push($x); )*
        v
    }};
}

// 4. making functions from an ident
macro_rules! make_getter {
    ($name:ident, $val:expr) => {
        fn $name() -> i32 {
            $val
        }
    };
}
make_getter!(answer, 42);
make_getter!(lucky, 7);

// 5. types with ty, and stringify!
macro_rules! show_size {
    ($($t:ty),+) => {
        $( println!("{:>8} = {} bytes", stringify!($t), std::mem::size_of::<$t>()); )+
    };
}

// 6. recursive: a sum
macro_rules! sum {
    () => { 0 };
    ($x:expr $(, $rest:expr)*) => { $x + sum!($($rest),*) };
}

// 7. hygiene: the inner x never mixes with the outer x
macro_rules! double_it {
    ($e:expr) => {{
        let x = $e; // compute it once
        x * 2
    }};
}

fn main() {
    hello!();
    println!("{} {} {:.2}", area!(square 4), area!(rect 3, 5), area!(circle 2));
    let v = my_vec![10, 20, 30,];
    println!("{:?}", v);
    println!("{} {}", answer(), lucky());
    show_size!(u8, i64, String, Option<Box<i32>>);
    println!("sum = {}", sum!(1, 2, 3, 4, 5));
    let x = 100;
    println!("double_it!(x + 1) = {}, outer x = {}", double_it!(x + 1), x);
    // a few std macros
    println!("{} {}:{}", file!().ends_with(".rs"), line!(), column!());
    let name = "Rust";
    println!("{}", format!("{name:-^12}"));
    assert!(v.len() == 3, "wrong length: {}", v.len());
    debug_assert_eq!(sum!(2, 2), 4);
    let _todo = || -> i32 { todo!("write later") }; // panics if called
    let _never = || -> i32 { unreachable!() };
    println!("{}", matches!(v.first(), Some(&n) if n > 5));
}
