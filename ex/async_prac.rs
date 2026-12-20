use std::time::{Duration, Instant};
use tokio::task::JoinSet;
use tokio::time::{sleep, timeout};

async fn check(site: &'static str, latency: u64) -> (&'static str, u64) {
    sleep(Duration::from_millis(latency)).await;
    (site, latency)
}

#[tokio::main]
async fn main() {
    let sites = [("ঢাকা.example", 120), ("চট্টগ্রাম.example", 80), ("সিলেট.example", 450), ("খুলনা.example", 250), ("রাজশাহী.example", 600)];
    let serial: u64 = sites.iter().map(|s| s.1).sum();
    let start = Instant::now();

    let mut set = JoinSet::new();
    for (site, ms) in sites {
        set.spawn(async move { (site, timeout(Duration::from_millis(300), check(site, ms)).await) });
    }
    let mut lines = Vec::new();
    while let Some(r) = set.join_next().await {
        let (site, res) = r.unwrap();
        lines.push(match res {
            Ok((_, ms)) => format!("✓ {} — {}ms", site, ms),
            Err(_) => format!("✗ {} — timeout", site),
        });
    }
    lines.sort();
    for l in &lines {
        println!("{}", l);
    }
    let took = start.elapsed().as_millis();
    println!("মোট সময় ~{}ms (ক্রমানুসারে হলে {}ms)", took / 100 * 100, serial);
}
