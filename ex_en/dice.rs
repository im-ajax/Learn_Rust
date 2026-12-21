use rand::Rng;

fn main() {
    let mut rng = rand::thread_rng();
    let roll = rng.gen_range(1..=6); // 1 to 6, both included
    println!("rolled: {}", roll);
}
