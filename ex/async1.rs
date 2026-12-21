use std::time::{Duration, Instant};
use tokio::time::sleep;

async fn fetch(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await; // নেটওয়ার্কের অপেক্ষার নকল
    format!("{} ({}ms)", name, ms)
}

#[tokio::main]
async fn main() {
    // Future অলস: এখানে কিছুই চলছে না
    let fut = fetch("lazy", 10);
    println!("Future created, but not running yet");
    println!("now await: {}", fut.await);

    // ১. ক্রমানুসারে: সময় যোগ হয়
    let t = Instant::now();
    let a = fetch("k", 100).await;
    let b = fetch("kh", 100).await;
    println!("one after another: {} {} → ~{}ms", a, b, t.elapsed().as_millis() / 50 * 50);

    // ২. join!: একসাথে — সময় = সবচেয়ে ধীরটা
    let t = Instant::now();
    let (a, b, c) = tokio::join!(fetch("k", 100), fetch("kh", 150), fetch("g", 50));
    println!("join!: {} {} {} → ~{}ms", a, b, c, t.elapsed().as_millis() / 50 * 50);

    // ৩. spawn: আলাদা task, runtime-এর থ্রেডগুলোতে
    let t = Instant::now();
    let mut handles = Vec::new();
    for i in 1..=5u64 {
        handles.push(tokio::spawn(async move { fetch(&format!("task{}", i), 100).await }));
    }
    let mut out = Vec::new();
    for h in handles {
        out.push(h.await.unwrap()); // JoinHandle-ও Future
    }
    println!("5 spawns: {} done → ~{}ms", out.len(), t.elapsed().as_millis() / 50 * 50);

    // ৪. ১০,০০০ task — থ্রেড হলে ভারী হতো, async-এ হালকা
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
