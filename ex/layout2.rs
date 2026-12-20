use std::mem::size_of;
use std::num::NonZeroU32;

#[allow(dead_code)]
enum Shape {
    Dot,
    Circle(f32),
    Rect(f32, f32),
}

#[allow(dead_code)]
#[repr(u8)]
enum Color {
    Red = 1,
    Green = 2,
}

struct Marker; // ZST

#[allow(dead_code)]
trait Speak {
    fn hi(&self);
}

fn main() {
    println!("--- niche optimization ---");
    println!("Option<&u8>        {}", size_of::<Option<&u8>>());
    println!("Option<Box<u64>>   {}", size_of::<Option<Box<u64>>>());
    println!("Option<bool>       {}", size_of::<Option<bool>>());
    println!("Option<char>       {}", size_of::<Option<char>>());
    println!("Option<NonZeroU32> {}", size_of::<Option<NonZeroU32>>());
    println!("Option<u32>        {}   ← niche নেই, ট্যাগ লাগে", size_of::<Option<u32>>());
    println!("Option<String>     {}", size_of::<Option<String>>());
    println!("Option<Option<bool>> {}", size_of::<Option<Option<bool>>>());

    println!("--- enum ---");
    println!("Shape {}  (ট্যাগ + সবচেয়ে বড় ভ্যারিয়েন্ট)", size_of::<Shape>());
    println!("Color {}", size_of::<Color>());
    println!("Result<u32, ()> {}", size_of::<Result<u32, ()>>());

    println!("--- fat pointer ---");
    println!("&dyn Speak {}, Box<dyn Speak> {}", size_of::<&dyn Speak>(), size_of::<Box<dyn Speak>>());

    println!("--- ZST ---");
    println!("() {}, Marker {}, [u64; 0] {}", size_of::<()>(), size_of::<Marker>(), size_of::<[u64; 0]>());
    let v = vec![Marker, Marker, Marker];
    println!("Vec<Marker> len {}, capacity {} (= usize::MAX: ZST-এর জন্য কখনো Heap লাগে না)", v.len(), v.capacity());

    let n = NonZeroU32::new(5);
    let zero = NonZeroU32::new(0);
    println!("{:?} {:?}", n, zero);
}
