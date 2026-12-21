use std::collections::HashMap;
use std::fmt;

macro_rules! hashmap {
    ( $( $k:expr => $v:expr ),* $(,)? ) => {{
        let mut m = HashMap::new();
        $( m.insert($k, $v); )*
        m
    }};
}

macro_rules! max {
    ($x:expr) => { $x };
    ($x:expr, $($rest:expr),+) => {{
        let a = $x;
        let b = max!($($rest),+);
        if a > b { a } else { b }
    }};
}

macro_rules! newtype {
    ($name:ident, $inner:ty) => {
        #[derive(Debug, Clone, Copy, PartialEq)]
        struct $name($inner);
        impl fmt::Display for $name {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{} {}", self.0, stringify!($name))
            }
        }
    };
}

newtype!(Meters, f64);
newtype!(Seconds, u32);

fn main() {
    let m = hashmap! { "k" => 1, "kh" => 2, "g" => 3, };
    let mut keys: Vec<_> = m.iter().collect();
    keys.sort();
    println!("{} items: {}", m.len(), keys.iter().map(|(k, v)| format!("{k}={v}")).collect::<Vec<_>>().join(" "));
    println!("max = {}", max!(3, 9, 2, 7));
    println!("{} | {}", Meters(3.5), Seconds(60));
}
