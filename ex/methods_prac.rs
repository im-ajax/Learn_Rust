struct BankAccount {
    owner: String,
    balance: u64,
}

impl BankAccount {
    fn new(owner: &str) -> Self {
        BankAccount { owner: owner.to_string(), balance: 0 }
    }
    fn deposit(&mut self, amount: u64) {
        self.balance += amount;
    }
    fn withdraw(&mut self, amount: u64) -> bool {
        if amount > self.balance {
            return false;
        }
        self.balance -= amount;
        true
    }
    fn balance(&self) -> u64 {
        self.balance
    }
    fn close(self) -> u64 {
        println!("{} এর অ্যাকাউন্ট বন্ধ", self.owner);
        self.balance
    }
}

fn main() {
    let mut acc = BankAccount::new("করিম");
    acc.deposit(1000);
    println!("তোলা গেল? {}", acc.withdraw(300));
    println!("তোলা গেল? {}", acc.withdraw(5000));
    println!("বাকি: {}", acc.balance());
    let rest = acc.close();
    println!("ফেরত: {}", rest);
}
