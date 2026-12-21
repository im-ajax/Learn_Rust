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
        println!("{}'s account closed", self.owner);
        self.balance
    }
}

fn main() {
    let mut acc = BankAccount::new("Karim");
    acc.deposit(1000);
    println!("withdrawn? {}", acc.withdraw(300));
    println!("withdrawn? {}", acc.withdraw(5000));
    println!("left: {}", acc.balance());
    let rest = acc.close();
    println!("returned: {}", rest);
}
