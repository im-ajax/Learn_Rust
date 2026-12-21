const VAT_PERCENT: u32 = 15;

fn main() {
    let price = "250";
    let price: u32 = price.parse().expect("price is not a number");
    let with_vat = price + price * VAT_PERCENT / 100;
    println!("price {} taka, with VAT {} taka", price, with_vat);

    let mut total = 0;
    total += 120;
    total += 80;
    total += with_vat;
    println!("total: {} taka", total);
}
