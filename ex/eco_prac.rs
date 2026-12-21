use anyhow::{Context, Result};
use serde::Deserialize;

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct Config {
    name: String,
    #[serde(default = "default_port")]
    port: u16,
    #[serde(default)]
    features: Vec<String>,
    db: Db,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct Db {
    url: String,
    pool: u32,
}

fn default_port() -> u16 {
    3000
}

fn load(path: &str) -> Result<Config> {
    let text = std::fs::read_to_string(path).with_context(|| format!("could not read {}", path))?;
    let cfg = serde_json::from_str(&text).with_context(|| format!("bad config in {}", path))?;
    Ok(cfg)
}

fn main() {
    std::fs::write("/tmp/good.json", r#"{"name": "app", "features": ["a","b"], "db": {"url": "postgres://x", "pool": 5}}"#).unwrap();
    std::fs::write("/tmp/typo.json", r#"{"name": "app", "prot": 80, "db": {"url": "x", "pool": 1}}"#).unwrap();
    for p in ["/tmp/good.json", "/tmp/typo.json", "/tmp/missing.json"] {
        match load(p) {
            Ok(c) => println!("✓ {} port={} features={} pool={} url={}", c.name, c.port, c.features.len(), c.db.pool, c.db.url),
            Err(e) => println!("✗ {:#}", e),
        }
    }
}
