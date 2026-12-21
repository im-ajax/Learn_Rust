fn main() {
    // arithmetic
    println!("{} {} {} {} {}", 17 + 5, 17 - 5, 17 * 5, 17 / 5, 17 % 5);
    println!("{}", 2 + 3 * 4);        // 14
    println!("{}", (2 + 3) * 4);      // 20
    println!("{}", 2_i32.pow(10));    // 1024: power
    println!("{:.3}", 2.0_f64.sqrt());

    // comparison and logic
    let age = 15;
    let has_ticket = true;
    let can_enter = age >= 12 && has_ticket;
    println!("can enter? {}", can_enter);
    println!("{}", !can_enter || age > 100);

    // a block is an expression: it gives the last line's value
    let area = {
        let w = 4;
        let h = 5;
        w * h                          // no ; = this is the value
    };
    println!("area: {}", area);

    // a ; throws the value away, the result is ()
    let nothing = {
        let w = 4;
        w * 2; // the compiler warns: unused arithmetic operation
    };
    println!("{:?}", nothing);         // ()
}
