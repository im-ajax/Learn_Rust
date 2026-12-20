/// একটি সাধারণ ব্যাংক অ্যাকাউন্ট।
///
/// ```
/// let mut a = my_crate::BankAccount::new();
/// a.deposit(100);
/// assert_eq!(a.balance(), 100);
/// ```
pub struct BankAccount {
    balance: u64,
}

impl BankAccount {
    pub fn new() -> Self { BankAccount { balance: 0 } }
    pub fn deposit(&mut self, amt: u64) { self.balance += amt; }
    pub fn withdraw(&mut self, amt: u64) -> bool {
        if amt > self.balance { return false; }
        self.balance -= amt;
        true
    }
    pub fn balance(&self) -> u64 { self.balance }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn deposit_increases_balance() {
        let mut a = BankAccount::new();
        a.deposit(500);
        assert_eq!(a.balance(), 500);
    }

    #[test]
    fn withdraw_more_than_balance_fails() {
        let mut a = BankAccount::new();
        a.deposit(100);
        assert!(!a.withdraw(150));
        assert_eq!(a.balance(), 100);
    }

    #[test]
    fn zero_deposit_changes_nothing() {
        let mut a = BankAccount::new();
        a.deposit(0);
        assert_eq!(a.balance(), 0);
    }
}
