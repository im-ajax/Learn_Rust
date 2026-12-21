use std::sync::Arc;
use std::time::Duration;
use tokio::sync::{mpsc, oneshot, Mutex};
use tokio::time::{sleep, timeout};

async fn slow(ms: u64) -> u64 {
    sleep(Duration::from_millis(ms)).await;
    ms
}

#[tokio::main]
async fn main() {
    // select!: whichever finishes first wins; the other is cancelled (dropped)
    tokio::select! {
        v = slow(50) => println!("select!: the fast one won {}ms", v),
        v = slow(500) => println!("select!: the slow one won {}ms", v),
    }

    // timeout
    match timeout(Duration::from_millis(100), slow(300)).await {
        Ok(v) => println!("on time {}", v),
        Err(_) => println!("timeout! took more than 100ms"),
    }

    // async channel
    let (tx, mut rx) = mpsc::channel::<String>(8);
    for id in 1..=3 {
        let tx = tx.clone();
        tokio::spawn(async move {
            sleep(Duration::from_millis(10 * id)).await;
            tx.send(format!("producer {}", id)).await.unwrap();
        });
    }
    drop(tx);
    while let Some(m) = rx.recv().await {
        println!("received: {}", m);
    }

    // oneshot: a one-time answer
    let (tx, rx) = oneshot::channel();
    tokio::spawn(async move {
        tx.send(42).unwrap();
    });
    println!("oneshot answer: {}", rx.await.unwrap());

    // tokio::sync::Mutex: the lock can be held across .await
    let shared = Arc::new(Mutex::new(Vec::new()));
    let mut hs = vec![];
    for i in 0..3 {
        let s = Arc::clone(&shared);
        hs.push(tokio::spawn(async move {
            let mut g = s.lock().await;
            sleep(Duration::from_millis(5)).await; // holding the guard across await: fine with tokio's Mutex
            g.push(i);
        }));
    }
    for h in hs {
        h.await.unwrap();
    }
    let mut v = shared.lock().await.clone();
    v.sort();
    println!("async Mutex: {:?}", v);

    // spawn_blocking: CPU-heavy work on a separate thread pool
    let sum = tokio::task::spawn_blocking(|| (1..=10_000_000u64).sum::<u64>()).await.unwrap();
    println!("spawn_blocking sum: {}", sum);

    // interval: a regular tick
    let mut iv = tokio::time::interval(Duration::from_millis(20));
    for i in 1..=3 {
        iv.tick().await;
        println!("tick {}", i);
    }
}
