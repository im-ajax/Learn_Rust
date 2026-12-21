fn calculate_length(s: &String) -> usize {
    s.len() // শুধু ধার নেওয়া: মালিকানা নেই, তাই এখানে drop হয় না
}

fn add_world(s: &mut String) {
    s.push_str(", World"); // &mut দিয়ে আসল ডেটা বদলানো
}

fn main() {
    let mut text = String::from("Hello");

    let len = calculate_length(&text); // & = ধার দাও
    println!("length of '{}' is {}", text, len); // text এখনো আমাদের

    add_world(&mut text);
    println!("{}", text);

    // অনেকগুলো &T একসাথে ঠিক আছে
    let r1 = &text;
    let r2 = &text;
    println!("{} | {}", r1, r2);

    // r1, r2-এর শেষ ব্যবহার হয়ে গেছে, তাই এখন &mut নেওয়া যায় (NLL)
    let r3 = &mut text;
    r3.push('!');
    println!("{}", text);
}
