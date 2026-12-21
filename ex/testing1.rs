/// দুটি সংখ্যা যোগ করে।
///
/// # উদাহরণ
/// ```
/// assert_eq!(my_crate::add(2, 3), 5);
/// ```
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

pub struct Rectangle {
    pub w: u32,
    pub h: u32,
}

impl Rectangle {
    pub fn new(w: u32, h: u32) -> Self {
        Rectangle { w, h }
    }
    pub fn area(&self) -> u32 {
        self.w * self.h
    }
    pub fn can_hold(&self, o: &Rectangle) -> bool {
        self.w > o.w && self.h > o.h
    }
}

pub fn divide(a: i32, b: i32) -> i32 {
    if b == 0 {
        panic!("division by zero");
    }
    a / b
}

fn internal_double(x: i32) -> i32 {
    x * 2 // প্রাইভেট, কিন্তু টেস্ট মডিউল দেখতে পারে
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn add_works() {
        assert_eq!(add(2, 3), 5);
        assert_ne!(add(2, 2), 5);
    }

    #[test]
    fn area_of_square() {
        let r = Rectangle::new(4, 4);
        assert_eq!(r.area(), 16, "wrong area for the square");
    }

    #[test]
    fn larger_holds_smaller() {
        let big = Rectangle::new(8, 7);
        let small = Rectangle::new(5, 1);
        assert!(big.can_hold(&small));
        assert!(!small.can_hold(&big));
    }

    #[test]
    #[should_panic(expected = "zero")]
    fn divide_by_zero_panics() {
        divide(1, 0);
    }

    #[test]
    fn private_fn_testable() {
        assert_eq!(internal_double(21), 42);
    }

    #[test]
    fn with_result() -> Result<(), String> {
        let n: i32 = "7".parse().map_err(|_| "parse failed".to_string())?;
        if add(n, 1) == 8 { Ok(()) } else { Err("wrong sum".into()) }
    }

    #[test]
    #[ignore]
    fn very_slow_test() {
        // cargo test -- --ignored দিলে চলবে
    }
}
