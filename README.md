# 🔐 Password Generator 🛡️(March 2024)

A simple, secure password generator built with vanilla HTML, CSS, and JavaScript. This project was created to practice fundamental front-end development skills while building a useful security tool.

Generate strong, customizable passwords with various character sets and instantly copy them to your clipboard or download them as text files.


---


## 🚀 Features


* **Customizable Character Sets** 🔤:

    * Lowercase Letters: `a-z`

    * Uppercase Letters: `A-Z`

    * Numbers: `0-9`

    * Special Characters: `!@#$%^&*()_+-={}`

* **Adjustable Length** 📏: Choose password length from 4 to 24 characters using an interactive slider.

* **Password Strength Indicator** 💪: Real-time visual feedback showing password strength from "Very Weak" to "Very Strong".

* **Copy to Clipboard** 📋: One-click copy functionality with visual confirmation.

* **Download Feature** 💾: Save generated passwords as `.txt` files for secure storage.

* **Show/Hide Toggle** 👁️: Toggle password visibility for easy verification.

* **Guaranteed Character Inclusion** ✅: Ensures at least one character from each selected character set.

* **Modern Dark Theme** 🌙: Sleek black and orange color scheme for comfortable viewing.


---


## 🧰 Tech Stack



* **HTML5**

* **CSS3**

* **JavaScript (ES6+)**



---



## 💻 Getting Started



To view and run the password generator locally:

1.  **Clone the repository:**

    ```bash

    git clone https://github.com/rahilkotwal02/password-generator.git

    ```

2.  **Navigate to the project folder:**

    ```bash

    cd password-generator

    ```

3.  **Open the `index.html` file in your browser:**

    Simply double-click the `index.html` file or open it from your browser's "File" menu.


---


## 🔧 How to Use



1.  **Select Character Types**: Check the boxes for the character sets you want to include (a-z, A-Z, 0-9, special characters).

2.  **Adjust Length**: Use the slider to set your desired password length.

3.  **Generate**: Click the "Generate" button to create a new password.

4.  **Copy or Download**: Use the "Copy" button to copy to clipboard or "Download" to save as a text file.

5.  **Toggle Visibility**: Click the eye icon (👁️) to show/hide the password.



---



## 🛡️ Security Features



* **Client-Side Only**: All password generation happens locally in your browser—no data is sent to any servers.

* **Cryptographically Secure Randomness**: Uses `window.crypto.getRandomValues()` for generating unpredictable passwords.

* **No Storage**: Passwords are not stored anywhere unless you explicitly download them.


---


## 📁 Folder Structure

```plaintext
password-generator/
├── index.html
├── style.css
└── script.js