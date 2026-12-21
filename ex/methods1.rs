#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // Associated function: self নেই → Rectangle::new(3, 4)
    fn new(width: u32, height: u32) -> Self {
        Self { width, height }
    }

    fn square(size: u32) -> Self {
        Self::new(size, size)
    }

    // &self: শুধু পড়ে
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }

    fn is_square(&self) -> bool {
        self.width == self.height
    }

    // &mut self: নিজেকে বদলায়
    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }

    // self: মালিকানা নিয়ে রূপান্তর
    fn into_tuple(self) -> (u32, u32) {
        (self.width, self.height)
    }
}

fn main() {
    let mut rect = Rectangle::new(3, 4);
    println!("area {}", rect.area());
    println!("same: {}", Rectangle::area(&rect)); // method আসলে এটাই

    rect.scale(2);
    println!("after growing {:?}", rect);

    let small = Rectangle::square(2);
    println!("fits? {}, square? {}", rect.can_hold(&small), small.is_square());

    let t = rect.into_tuple();
    println!("{:?}", t);
    // println!("{:?}", rect); // এরর: rect moved
}
