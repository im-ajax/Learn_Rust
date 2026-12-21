use std::fmt;

#[derive(Debug, PartialEq)]
enum ConfigError {
    MissingHost,
    MissingPort,
    BadPort(String),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ConfigError::MissingHost => write!(f, "host missing"),
            ConfigError::MissingPort => write!(f, "port missing"),
            ConfigError::BadPort(p) => write!(f, "bad port: {}", p),
        }
    }
}

fn parse_config(text: &str) -> Result<(String, u16), ConfigError> {
    let mut host = None;
    let mut port = None;
    for part in text.split(';') {
        if let Some((k, v)) = part.split_once('=') {
            match k.trim() {
                "host" => host = Some(v.trim().to_string()),
                "port" => {
                    let p = v.trim().parse::<u16>().map_err(|_| ConfigError::BadPort(v.to_string()))?;
                    port = Some(p);
                }
                _ => {}
            }
        }
    }
    let host = host.ok_or(ConfigError::MissingHost)?;
    let port = port.ok_or(ConfigError::MissingPort)?;
    Ok((host, port))
}

fn main() {
    for t in ["host=localhost;port=8080", "host=x", "host=x;port=dhaka"] {
        match parse_config(t) {
            Ok((h, p)) => println!("{} → {}:{}", t, h, p),
            Err(e) => println!("{} → error: {}", t, e),
        }
    }
}
