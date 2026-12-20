struct Point {
    x: i32,
    y: i32,
}

enum Shape {
    Circle { center: Point, radius: u32 },
    Line(Point, Point),
}

fn main() {
    // struct ভাঙা
    let p = Point { x: 3, y: 0 };
    let Point { x, y } = p;
    println!("x={x}, y={y}");
    match p {
        Point { x: 0, .. } => println!("y অক্ষের ওপর"),
        Point { y: 0, x } => println!("x অক্ষের ওপর, x = {x}"),
        Point { .. } => println!("অন্য কোথাও"),
    }

    // nested enum + struct ভাঙা
    let shapes = [
        Shape::Circle { center: Point { x: 0, y: 0 }, radius: 5 },
        Shape::Line(Point { x: 1, y: 2 }, Point { x: 4, y: 6 }),
    ];
    for s in &shapes {
        match s {
            Shape::Circle { center: Point { x: 0, y: 0 }, radius } => {
                println!("কেন্দ্রে বৃত্ত, ব্যাসার্ধ {radius}")
            }
            Shape::Circle { radius, .. } => println!("বৃত্ত {radius}"),
            Shape::Line(a, b) => {
                let len = (((b.x - a.x).pow(2) + (b.y - a.y).pow(2)) as f64).sqrt();
                println!("রেখার দৈর্ঘ্য {len}");
            }
        }
    }

    // tuple-এর ভেতরে tuple
    let ((a, b), c) = ((1, 2), 3);
    println!("{a} {b} {c}");

    // slice pattern
    let nums = [1, 2, 3, 4, 5];
    match nums {
        [first, .., last] => println!("প্রথম {first}, শেষ {last}"),
    }
    let v = vec![10, 20];
    match v.as_slice() {
        [] => println!("খালি"),
        [one] => println!("একটি: {one}"),
        [a, b] => println!("দুটি: {a}, {b}"),
        [a, rest @ ..] => println!("{a} এবং আরো {}টি", rest.len()),
    }
}
