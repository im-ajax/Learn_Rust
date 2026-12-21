use std::marker::PhantomData;

// typestate: the state lives in the type
struct Draft;
struct Review;
struct Published;

struct Post<State> {
    text: String,
    _s: PhantomData<State>, // zero bytes
}

impl Post<Draft> {
    fn new() -> Self {
        Post { text: String::new(), _s: PhantomData }
    }
    fn write(mut self, t: &str) -> Self {
        self.text.push_str(t);
        self
    }
    fn submit(self) -> Post<Review> {
        Post { text: self.text, _s: PhantomData }
    }
}

impl Post<Review> {
    fn approve(self) -> Post<Published> {
        Post { text: self.text, _s: PhantomData }
    }
    fn reject(self) -> Post<Draft> {
        Post { text: self.text, _s: PhantomData }
    }
}

impl Post<Published> {
    fn content(&self) -> &str {
        &self.text
    }
}

// a builder that refuses to build without the required field
struct NoUrl;
struct HasUrl(String);

struct RequestBuilder<U> {
    url: U,
    timeout: u32,
}

impl RequestBuilder<NoUrl> {
    fn new() -> Self {
        RequestBuilder { url: NoUrl, timeout: 30 }
    }
    fn url(self, u: &str) -> RequestBuilder<HasUrl> {
        RequestBuilder { url: HasUrl(u.to_string()), timeout: self.timeout }
    }
}

impl<U> RequestBuilder<U> {
    fn timeout(mut self, t: u32) -> Self {
        self.timeout = t;
        self
    }
}

impl RequestBuilder<HasUrl> {
    fn build(self) -> String {
        format!("GET {} (timeout {}s)", self.url.0, self.timeout)
    }
}

fn main() {
    let post = Post::new().write("Rust is great!");
    // post.content(); // error: Post<Draft> has no content
    let review = post.submit();
    let back = review.reject().write(" Added more.");
    let published = back.submit().approve();
    println!("published: {}", published.content());
    println!("size of Post = size of String: {}", std::mem::size_of::<Post<Draft>>());

    let req = RequestBuilder::new().timeout(5).url("https://example.com").build();
    // RequestBuilder::new().build(); // error: no build without a URL
    println!("{}", req);
}
