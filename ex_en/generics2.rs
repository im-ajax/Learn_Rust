#[derive(Debug, Clone, Copy)]
struct Point<T> {
    x: T,
    y: T,
}

// a method for every T
impl<T> Point<T> {
    fn new(x: T, y: T) -> Self {
        Point { x, y }
    }
    fn x(&self) -> &T {
        &self.x
    }
}

// an extra method only for f64 Points
impl Point<f64> {
    fn distance_from_origin(&self) -> f64 {
        (self.x * self.x + self.y * self.y).sqrt()
    }
}

// impl with a bound: only when T can be added
impl<T: std::ops::Add<Output = T> + Copy> Point<T> {
    fn sum(&self) -> T {
        self.x + self.y
    }
}

// const generics: the array length is a parameter too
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
    println!("x = {}, distance = {}", p.x(), p.distance_from_origin());
    let q = Point::new(2, 9);
    println!("sum = {}", q.sum());
    // q.distance_from_origin(); // error: this method exists only on Point<f64>

    println!("{} {}", total([1, 2, 3]), total([10, 20, 30, 40, 50]));

    let mut g: Grid<5, 2> = Grid::new();
    g.cells[1][2] = '#';
    g.show();
}
