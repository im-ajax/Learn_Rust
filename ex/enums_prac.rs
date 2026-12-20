#[derive(Debug)]
enum Shape {
    Circle(f64),
    Rectangle(f64, f64),
    Triangle { a: f64, b: f64, c: f64 },
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(r) => std::f64::consts::PI * r * r,
            Shape::Rectangle(w, h) => w * h,
            Shape::Triangle { a, b, c } => {
                let s = (a + b + c) / 2.0;
                (s * (s - a) * (s - b) * (s - c)).sqrt()
            }
        }
    }
}

fn find_shape(shapes: &[Shape], min_area: f64) -> Option<&Shape> {
    shapes.iter().find(|s| s.area() > min_area)
}

fn main() {
    let shapes = vec![
        Shape::Rectangle(2.0, 3.0),
        Shape::Triangle { a: 3.0, b: 4.0, c: 5.0 },
        Shape::Circle(2.0),
    ];
    for s in &shapes {
        println!("{:?} → {:.2}", s, s.area());
    }
    println!("{:?}", find_shape(&shapes, 10.0));
    println!("{:?}", find_shape(&shapes, 100.0));
}
