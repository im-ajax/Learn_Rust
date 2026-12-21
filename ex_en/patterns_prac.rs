enum Token {
    Num(f64),
    Op(char),
}

fn apply(a: f64, op: char, b: f64) -> Option<f64> {
    match op {
        '+' => Some(a + b),
        '-' => Some(a - b),
        '*' | '×' => Some(a * b),
        '/' | '÷' if b != 0.0 => Some(a / b),
        _ => None,
    }
}

fn eval(tokens: &[Token]) -> Option<f64> {
    match tokens {
        [Token::Num(a), Token::Op(o), Token::Num(b)] => apply(*a, *o, *b),
        _ => None,
    }
}

fn main() {
    use Token::*;
    println!("{:?}", eval(&[Num(8.0), Op('/'), Num(2.0)]));
    println!("{:?}", eval(&[Num(8.0), Op('÷'), Num(0.0)]));
    println!("{:?}", eval(&[Num(3.0), Op('×'), Num(4.0)]));
    println!("{:?}", eval(&[Num(1.0)]));
}
