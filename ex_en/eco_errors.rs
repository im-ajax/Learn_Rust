// ---- library side: specific errors with thiserror, so the caller can match ----
mod parser {
    use thiserror::Error;

    #[derive(Debug, Error)]
    pub enum ParseError {
        #[error("line {line}: '=' not found")]
        MissingEquals { line: usize },
        #[error("line {line}: value of '{key}' is not a number")]
        BadNumber {
            line: usize,
            key: String,
            #[source] // keep the underlying cause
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

// ---- app side: anyhow to raise errors easily and add context ----
use anyhow::{bail, Context, Result};

fn load(name: &str, text: &str) -> Result<i64> {
    let pairs = parser::parse(text).with_context(|| format!("while reading the '{}' config", name))?;
    if pairs.is_empty() {
        bail!("'{}' is empty", name);
    }
    Ok(pairs.iter().map(|(_, v)| v).sum())
}

fn main() {
    for (name, text) in [("good", "a = 1\nb = 2"), ("bad", "a = 1\nb = two"), ("broken", "a 1"), ("empty", "")] {
        match load(name, text) {
            Ok(sum) => println!("{}: sum {}", name, sum),
            Err(e) => {
                println!("{}: {}", name, e); // only the top message
                for cause in e.chain().skip(1) {
                    println!("    cause: {}", cause); // the whole chain of causes
                }
                // the caller can catch the specific error type if it wants
                if let Some(parser::ParseError::BadNumber { key, .. }) = e.downcast_ref::<parser::ParseError>() {
                    println!("    (key to fix: {})", key);
                }
            }
        }
    }
}
