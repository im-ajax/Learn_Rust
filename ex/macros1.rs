// ১. সবচেয়ে সরল: কোনো ইনপুট নেই
macro_rules! hello {
    () => {
        println!("হ্যালো ম্যাক্রো!")
    };
}

// ২. একাধিক নিয়ম (match-এর মতো, উপর থেকে নিচে)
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

// ৩. Repetition: নিজের vec!
macro_rules! my_vec {
    ( $( $x:expr ),* $(,)? ) => {{
        let mut v = Vec::new();
        $( v.push($x); )*
        v
    }};
}

// ৪. ident দিয়ে ফাংশন বানানো
macro_rules! make_getter {
    ($name:ident, $val:expr) => {
        fn $name() -> i32 {
            $val
        }
    };
}
make_getter!(answer, 42);
make_getter!(lucky, 7);

// ৫. ty দিয়ে টাইপ, আর stringify!
macro_rules! show_size {
    ($($t:ty),+) => {
        $( println!("{:>8} = {} বাইট", stringify!($t), std::mem::size_of::<$t>()); )+
    };
}

// ৬. রিকার্সিভ: যোগফল
macro_rules! sum {
    () => { 0 };
    ($x:expr $(, $rest:expr)*) => { $x + sum!($($rest),*) };
}

// ৭. hygiene: ভেতরের x বাইরের x-এর সাথে মেশে না
macro_rules! double_it {
    ($e:expr) => {{
        let x = $e; // একবার হিসাব করে রাখি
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
    println!("double_it!(x + 1) = {}, বাইরের x = {}", double_it!(x + 1), x);
    // কিছু std ম্যাক্রো
    println!("{} {}:{}", file!().ends_with(".rs"), line!(), column!());
    let name = "রাস্ট";
    println!("{}", format!("{name:-^12}"));
    assert!(v.len() == 3, "দৈর্ঘ্য ভুল: {}", v.len());
    debug_assert_eq!(sum!(2, 2), 4);
    let _todo = || -> i32 { todo!("পরে লিখব") }; // ডাকলে panic
    let _never = || -> i32 { unreachable!() };
    println!("{}", matches!(v.first(), Some(&n) if n > 5));
}
