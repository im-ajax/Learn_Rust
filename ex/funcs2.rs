fn factorial(n: u64) -> u64 {
    if n == 0 {
        return 1; // base case: এখানেই থামে
    }
    n * factorial(n - 1) // নিজেকেই ডাকে
}

fn first_negative(nums: [i32; 5]) -> i32 {
    for n in nums {
        if n < 0 {
            return n; // মাঝপথে আগেই ফেরত
        }
    }
    0
}

fn main() {
    println!("5! = {}", factorial(5));
    println!("20! = {}", factorial(20));
    println!("{}", first_negative([3, 8, -2, 7, -9]));
}
