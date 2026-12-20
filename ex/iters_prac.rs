struct Countdown(u32);

impl Iterator for Countdown {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        if self.0 == 0 {
            return None;
        }
        self.0 -= 1;
        Some(self.0 + 1)
    }
}

fn main() {
    let students = vec![("রিয়া", 88u32), ("জয়", 35), ("মিতা", 95), ("অমিত", 40), ("বিনু", 22)];

    let passed: Vec<&str> = students.iter().filter(|(_, m)| *m >= 40).map(|(n, _)| *n).collect();
    println!("পাস: {}", passed.join(", "));

    let avg = students.iter().map(|(_, m)| *m as f64).sum::<f64>() / students.len() as f64;
    println!("গড়: {:.1}", avg);

    let top = students.iter().max_by_key(|(_, m)| *m).unwrap();
    println!("সর্বোচ্চ: {} ({})", top.0, top.1);

    let mut sorted = students.clone();
    sorted.sort_by(|a, b| a.0.cmp(b.0));
    let names: Vec<String> = sorted.iter().map(|(n, m)| format!("{}:{}", n, m)).collect();
    println!("নাম অনুযায়ী: {}", names.join(" "));

    let (pass, fail): (Vec<&(&str, u32)>, Vec<&(&str, u32)>) = students.iter().partition(|(_, m)| *m >= 40);
    println!("পাস {} জন, ফেল {} জন", pass.len(), fail.len());

    let cd: Vec<String> = Countdown(5).map(|n| n.to_string()).collect();
    println!("{} … শুরু!", cd.join(" "));
}
