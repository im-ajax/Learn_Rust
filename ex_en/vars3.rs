const SECONDS_PER_HOUR: u32 = 60 * 60;   // computed at compile time
const SCHOOL_NAME: &str = "School of Light";
static GREETING: &str = "welcome";       // lives at a fixed address for the whole program

fn main() {
    let hours = 3;
    println!("{} hours = {} seconds", hours, hours * SECONDS_PER_HOUR);
    println!("{}, {}!", GREETING, SCHOOL_NAME);
}
