use std::cell::RefCell;
use std::rc::{Rc, Weak};

#[derive(Debug)]
struct Node {
    name: String,
    parent: RefCell<Weak<Node>>,      // upward: Weak (not an owner)
    children: RefCell<Vec<Rc<Node>>>, // downward: Rc (owner)
}

fn node(name: &str) -> Rc<Node> {
    Rc::new(Node {
        name: name.to_string(),
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(vec![]),
    })
}

fn add_child(parent: &Rc<Node>, child: &Rc<Node>) {
    *child.parent.borrow_mut() = Rc::downgrade(parent);
    parent.children.borrow_mut().push(Rc::clone(child));
}

fn path(n: &Rc<Node>) -> String {
    match n.parent.borrow().upgrade() {
        Some(p) => format!("{}/{}", path(&p), n.name),
        None => n.name.clone(),
    }
}

fn main() {
    let leaf = node("rust.txt");
    println!("leaf's parent: {:?}", leaf.parent.borrow().upgrade().map(|p| p.name.clone()));
    {
        let root = node("home");
        let docs = node("docs");
        add_child(&root, &docs);
        add_child(&docs, &leaf);
        println!("path: {}", path(&leaf));
        println!(
            "docs: strong={}, weak={}",
            Rc::strong_count(&docs),
            Rc::weak_count(&docs)
        );
        let kids: Vec<String> = root.children.borrow().iter().map(|c| c.name.clone()).collect();
        println!("root's children: {:?}", kids);
    } // root and docs variables are gone → root's strong=0 → dropped → docs dropped too
    println!("leaf's parent after the scope: {:?}", leaf.parent.borrow().upgrade().map(|p| p.name.clone()));
    println!("leaf: strong={}, weak={}", Rc::strong_count(&leaf), Rc::weak_count(&leaf));
}
