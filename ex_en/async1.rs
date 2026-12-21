use std::time::{Duration, Instant};
use tokio::time::sleep;

async fn fetch(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await; // pretend to wait for the network
    format!("{} ({}ms)", name, ms)
}

#[tokio::main]
async fn main() {
    // Futures are lazy: nothing runs here
    let fut = fetch("lazy", 10);
    println!("Future created, but not running yet");
    println!("now await: {}", fut.await);

    // 1. one after another: the times add up
    let t = Instant::now();
    let a = fetch("k", 100).await;
    let b = fetch("kh", 100).await;
    println!("one after another: {} {} → ~{}ms", a, b, t.elapsed().as_millis() / 50 * 50);

    // 2. join!: together; time = the slowest one
    let t = Instant::now();
    let (a, b, c) = tokio::join!(fetch("k", 100), fetch("kh", 150), fetch("g", 50));
    println!("join!: {} {} {} → ~{}ms", a, b, c, t.elapsed().as_millis() / 50 * 50);

    // 3. spawn: separate tasks on the runtime's threads
    let t = Instant::now();
    let mut handles = Vec::new();
    for i in 1..=5u64 {
        handles.push(tokio::spawn(async move { fetch(&format!("task{}", i), 100).await }));
    }
    let mut out = Vec::new();
    for h in handles {
        out.push(h.await.unwrap()); // a JoinHandle is a Future too
    }
    println!("5 spawns: {} done → ~{}ms", out.len(), t.elapsed().as_millis() / 50 * 50);

    // 4. 10,000 tasks: heavy as threads, light with async
    let t = Instant::now();
    let mut set = tokio::task::JoinSet::new();
    for i in 0..10_000u64 {
        set.spawn(async move {
            sleep(Duration::from_millis(100)).await;
            i
        });
    }
    let mut sum = 0;
    while let Some(r) = set.join_next().await {
        sum += r.unwrap();
    }
    println!("10,000 tasks, sum {} → under one second? {}", sum, t.elapsed() < Duration::from_secs(1));
}
