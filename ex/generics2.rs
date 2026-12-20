#[derive(Debug, Clone, Copy)]
struct Point<T> {
    x: T,
    y: T,
}

// সব T-এর জন্য method
impl<T> Point<T> {
    fn new(x: T, y: T) -> Self {
        Point { x, y }
    }
    fn x(&self) -> &T {
        &self.x
    }
}

// শুধু f64 Point-এর জন্য বাড়তি method
impl Point<f64> {
    fn distance_from_origin(&self) -> f64 {
        (self.x * self.x + self.y * self.y).sqrt()
    }
}

// bound সহ impl: যোগ করা যায় এমন T হলে
impl<T: std::ops::Add<Output = T> + Copy> Point<T> {
    fn sum(&self) -> T {
        self.x + self.y
    }
}

// const generics: অ্যারের দৈর্ঘ্যও প্যারামিটার
fn total<const N: usize>(arr: [i32; N]) -> i32 {
    let mut s = 0;
    for x in arr {
        s += x;
    }
    s
}

struct Grid<const W: usize, const H: usize> {
    cells: [[char; W]; H],
}

impl<const W: usize, const H: usize> Grid<W, H> {
    fn new() -> Self {
        Grid { cells: [['.'; W]; H] }
    }
    fn show(&self) {
        for row in &self.cells {
            println!("{}", row.iter().collect::<String>());
        }
    }
}

fn main() {
    let p = Point::new(3.0, 4.0);
    println!("x = {}, দূরত্ব = {}", p.x(), p.distance_from_origin());
    let q = Point::new(2, 9);
    println!("যোগফল = {}", q.sum());
    // q.distance_from_origin(); // এরর: এই method শুধু Point<f64>-এ আছে

    println!("{} {}", total([1, 2, 3]), total([10, 20, 30, 40, 50]));

    let mut g: Grid<5, 2> = Grid::new();
    g.cells[1][2] = '#';
    g.show();
}
