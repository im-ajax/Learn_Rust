struct Point {
    x: i32,
    y: i32,
}

enum Shape {
    Circle { center: Point, radius: u32 },
    Line(Point, Point),
}

fn main() {
    // destructuring a struct
    let p = Point { x: 3, y: 0 };
    let Point { x, y } = p;
    println!("x={x}, y={y}");
    match p {
        Point { x: 0, .. } => println!("on the y axis"),
        Point { y: 0, x } => println!("on the x axis, x = {x}"),
        Point { .. } => println!("somewhere else"),
    }

    // destructuring a nested enum + struct
    let shapes = [
        Shape::Circle { center: Point { x: 0, y: 0 }, radius: 5 },
        Shape::Line(Point { x: 1, y: 2 }, Point { x: 4, y: 6 }),
    ];
    for s in &shapes {
        match s {
            Shape::Circle { center: Point { x: 0, y: 0 }, radius } => {
                println!("circle at the center, radius {radius}")
            }
            Shape::Circle { radius, .. } => println!("circle {radius}"),
            Shape::Line(a, b) => {
                let len = (((b.x - a.x).pow(2) + (b.y - a.y).pow(2)) as f64).sqrt();
                println!("line length {len}");
            }
        }
    }

    // a tuple inside a tuple
    let ((a, b), c) = ((1, 2), 3);
    println!("{a} {b} {c}");

    // slice pattern
    let nums = [1, 2, 3, 4, 5];
    match nums {
        [first, .., last] => println!("first {first}, last {last}"),
    }
    let v = vec![10, 20];
    match v.as_slice() {
        [] => println!("empty"),
        [one] => println!("one: {one}"),
        [a, b] => println!("two: {a}, {b}"),
        [a, rest @ ..] => println!("{a} and {} more", rest.len()),
    }
}
