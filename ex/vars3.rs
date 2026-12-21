const SECONDS_PER_HOUR: u32 = 60 * 60;   // কম্পাইল টাইমেই হিসাব হয়
const SCHOOL_NAME: &str = "School of Light";
static GREETING: &str = "welcome";       // নির্দিষ্ট ঠিকানায় পুরো প্রোগ্রাম জুড়ে থাকে

fn main() {
    let hours = 3;
    println!("{} hours = {} seconds", hours, hours * SECONDS_PER_HOUR);
    println!("{}, {}!", GREETING, SCHOOL_NAME);
}
