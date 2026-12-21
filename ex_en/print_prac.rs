fn main() {
    let items = [("rice", 2, 60.0), ("lentils", 1, 110.5), ("oil", 3, 175.0)];
    let mut total = 0.0;
    println!("{:<12}{:>4}{:>10}", "product", "number", "price");
    println!("{}", "-".repeat(26));
    for (name, qty, price) in items {
        let line = qty as f64 * price;
        total += line;
        println!("{:<12}{:>4}{:>10.2}", name, qty, line);
    }
    println!("{}", "-".repeat(26));
    println!("{:<16}{:>10.2}", "total", total);
}
