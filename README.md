# Hash – Password Generator

A modern password generator built using **vanilla HTML, CSS, and JavaScript** with a clean glassmorphism UI.

This project focuses on **frontend fundamentals, UI polish, and JavaScript logic** rather than frameworks or backend complexity.

---

## Features

- Generate random passwords instantly
- Adjustable password length (1–32 characters)
- Character set toggles:
  - Lowercase letters
  - Uppercase letters
  - Numbers
  - Symbols
- Custom toggle switches
- Glassmorphism UI with blur and depth
- One-click copy to clipboard
- Fully responsive design
- No external libraries or dependencies

---

## Tech Stack

- **HTML5**
- **CSS3**
  - Glassmorphism
  - Custom range slider
  - Animations
- **JavaScript (ES6)**
  - DOM manipulation
  - Event handling
  - Clipboard API

---

## Project Structure

```
Hash-Password-Generator/
│
├── index.html # HTML structure
├── styles.css # Styling and UI animations
├── script.js # Password generation logic
└── README.md
```


---

## How It Works

1. Select the password length using the slider
2. Enable or disable character types using toggle switches
3. JavaScript dynamically builds a character set
4. A random password is generated and displayed
5. The password can be copied using the Clipboard API

Validation prevents password generation when no character type is selected.

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ViralJain758/hash.git
   ```
2. Open index.html in any modern browser

No installation, build steps, or setup required.

---

## Important Notes

- Passwords are generated using Math.random()
- This method is not cryptographically secure
- Suitable for:
  - Learning and practice
  - UI/UX demonstrations
  - Frontend projects
- Not suitable for:
  - Real authentication systems
  - Security-critical applications
- The name Hash is used stylistically — no hashing algorithm is implemented.

---

## License

This project is open-source and free to use for learning and personal projects.

---

## Author

Viral Jain

Engineering student exploring frontend and full-stack development.
   
