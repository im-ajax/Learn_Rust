use std::time::{Duration, Instant};
use tokio::task::JoinSet;
use tokio::time::{sleep, timeout};

async fn check(site: &'static str, latency: u64) -> (&'static str, u64) {
    sleep(Duration::from_millis(latency)).await;
    (site, latency)
}

#[tokio::main]
async fn main() {
    let sites = [("dhaka.example", 120), ("chattogram.example", 80), ("sylhet.example", 450), ("khulna.example", 250), ("rajshahi.example", 600)];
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
    println!("total time ~{}ms (one after another: {}ms)", took / 100 * 100, serial);
}
