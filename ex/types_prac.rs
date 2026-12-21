fn main() {
    let marks: [u8; 5] = [85, 90, 78, 92, 88];
    let mut total: u32 = 0;
    for m in marks {
        total += m as u32; // u8-এ যোগ করলে ২৫৫ ছাড়িয়ে overflow হতো
    }
    let average = total as f64 / marks.len() as f64;
    println!("total: {}, average: {:.2}", total, average);
}
