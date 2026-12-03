# User Registration Form with React & Yup Validation

A clean, responsive user registration form built using **React (Vite)**, **React Hooks (`useState`)**, and **Yup** schema validation. This project demonstrates client-side form validation best practices, including real-time error clearing, password strength checks, and confirm-password matching.

## 🚀 Features
- **Schema-Based Validation with Yup:** Structured, reusable validation rules for Name, Email, Password, and Confirm Password.
- **Password Confirmation Check:** Uses `Yup.ref()` and `oneOf()` to ensure Password and Confirm Password match.
- **All-at-Once Error Reporting:** Uses `{ abortEarly: false }` to display all field errors simultaneously on submission.
- **Dynamic Error Clearing:** Clears individual field errors as soon as the user starts correcting the input.
- **Clean Dark UI:** Responsive card layout built with modern CSS.

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite)
- **State Management:** React Hooks (`useState`)
- **Validation Library:** Yup
- **Styling:** CSS3

## 📦 Installation & Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/gunasekaran006-alt/react-yup-registration-form.git](https://github.com/gunasekaran006-alt/react-yup-registration-form.git)

   Navigate to the frontend directory:

Bash
cd react-yup-registration-form/frontend
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
🧠 Key Concepts Practiced
Managing multi-field form state with useState

Asynchronous schema validation (async/await with try/catch)

Mapping Yup ValidationError.inner to field-specific error messages

Preventing default browser validation (noValidate) for custom UX

👨‍💻 Author
Gunasekaran S

AI Enhanced Full Stack Developer

GitHub: https://github.com/gunasekaran006-alt

⭐ If you like this project, give it a star!