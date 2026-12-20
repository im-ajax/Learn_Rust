// ---- লাইব্রেরি অংশ: thiserror দিয়ে নির্দিষ্ট এরর, যাতে কলার match করতে পারে ----
mod parser {
    use thiserror::Error;

    #[derive(Debug, Error)]
    pub enum ParseError {
        #[error("লাইন {line}: '=' পাওয়া যায়নি")]
        MissingEquals { line: usize },
        #[error("লাইন {line}: '{key}'-এর মান সংখ্যা নয়")]
        BadNumber {
            line: usize,
            key: String,
            #[source] // মূল কারণ ধরে রাখা
            source: std::num::ParseIntError,
        },
    }

    pub fn parse(text: &str) -> Result<Vec<(String, i64)>, ParseError> {
        let mut out = Vec::new();
        for (i, l) in text.lines().enumerate() {
            let (k, v) = l.split_once('=').ok_or(ParseError::MissingEquals { line: i + 1 })?;
            let n = v.trim().parse().map_err(|e| ParseError::BadNumber { line: i + 1, key: k.trim().into(), source: e })?;
            out.push((k.trim().to_string(), n));
        }
        Ok(out)
    }
}

// ---- অ্যাপ অংশ: anyhow দিয়ে সহজে এরর ওঠানো আর প্রসঙ্গ যোগ ----
use anyhow::{bail, Context, Result};

fn load(name: &str, text: &str) -> Result<i64> {
    let pairs = parser::parse(text).with_context(|| format!("'{}' কনফিগ পড়তে গিয়ে", name))?;
    if pairs.is_empty() {
        bail!("'{}' খালি", name);
    }
    Ok(pairs.iter().map(|(_, v)| v).sum())
}

fn main() {
    for (name, text) in [("ভালো", "a = 1\nb = 2"), ("খারাপ", "a = 1\nb = দুই"), ("ভাঙা", "a 1"), ("খালি", "")] {
        match load(name, text) {
            Ok(sum) => println!("{}: যোগফল {}", name, sum),
            Err(e) => {
                println!("{}: {}", name, e); // শুধু উপরের বার্তা
                for cause in e.chain().skip(1) {
                    println!("    কারণ: {}", cause); // পুরো কারণের চেইন
                }
                // কলার চাইলে নির্দিষ্ট এরর টাইপ ধরতে পারে
                if let Some(parser::ParseError::BadNumber { key, .. }) = e.downcast_ref::<parser::ParseError>() {
                    println!("    (ঠিক করতে হবে কী: {})", key);
                }
            }
        }
    }
}
