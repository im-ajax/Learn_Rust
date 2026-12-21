struct Tokenizer<'a> {
    input: &'a str,
    pos: usize,
}

impl<'a> Tokenizer<'a> {
    fn new(input: &'a str) -> Self {
        Tokenizer { input, pos: 0 }
    }

    fn next_word(&mut self) -> Option<&'a str> {
        let rest = &self.input[self.pos..];
        let trimmed = rest.trim_start();
        if trimmed.is_empty() {
            return None;
        }
        let start = self.pos + (rest.len() - trimmed.len());
        let len = trimmed.find(' ').unwrap_or(trimmed.len());
        self.pos = start + len;
        Some(&self.input[start..start + len])
    }
}

fn main() {
    let text = String::from("  Rust   is fast and safe ");
    let words: Vec<&str>;
    {
        let mut t = Tokenizer::new(&text);
        let mut v = Vec::new();
        while let Some(w) = t.next_word() {
            v.push(w);
        }
        words = v;
    } // t এখানে মরে গেল, কিন্তু words এখনো বৈধ — কারণ ওরা text-এর lifetime 'a-তে বাঁধা
    println!("{} words: {}", words.len(), words.join(" | "));
}
