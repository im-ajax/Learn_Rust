use unicode_segmentation::UnicodeSegmentation;

fn main() {
    for w in ["নমস্কার", "বাংলা", "স্কুল"] {
        let g: Vec<&str> = w.graphemes(true).collect();
        println!(
            "{w}: bytes {}, chars {}, graphemes {} → {}",
            w.len(),
            w.chars().count(),
            g.len(),
            g.join(" | ")
        );
    }
    // reverse correctly by grapheme
    let rev: String = "বাংলা".graphemes(true).rev().collect();
    println!("reversed: {}", rev);
}
