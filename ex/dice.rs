use rand::Rng;

fn main() {
    let mut rng = rand::thread_rng();
    let roll = rng.gen_range(1..=6); // ১ থেকে ৬, দুটোই সহ
    println!("ছক্কায় উঠেছে: {}", roll);
}
