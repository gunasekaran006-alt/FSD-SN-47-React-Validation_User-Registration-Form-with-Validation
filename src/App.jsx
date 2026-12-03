import React, { useState } from "react";
import * as Yup from "yup";
import "./App.css";

// 1. Define Yup Validation Schema
const registrationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
});

function App() {
  // 2. State to store form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // 3. State to store field-level validation errors
  const [errors, setErrors] = useState({});

  // 4. State to show success message after valid submission
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input changes and clear individual field errors dynamically
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Clear the error for the field currently being edited
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }

    setSuccessMessage("");
  };

  // Handle form submission with Yup validation
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // abortEarly: false collects all validation errors at once
      await registrationSchema.validate(formData, { abortEarly: false });

      // Clear previous errors and show success message
      setErrors({});
      setSuccessMessage("Registration successful! All inputs are valid.");
      console.log("Registered User Data:", formData);

      // Reset form fields
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (validationError) {
      // Map Yup errors into an object keyed by field name
      const formattedErrors = {};
      validationError.inner.forEach((err) => {
        if (!formattedErrors[err.path]) {
          formattedErrors[err.path] = err.message;
        }
      });

      setErrors(formattedErrors);
      setSuccessMessage("");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="registration-card" onSubmit={handleSubmit} noValidate>
        <h2>Create Account</h2>
        <p className="subtitle">React Hooks + Yup Schema Validation</p>

        {successMessage && <div className="success-banner">{successMessage}</div>}

        <div className="input-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="example@email.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Min 6 chars, 1 uppercase, 1 number"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "input-error" : ""}
          />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? "input-error" : ""}
          />
          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Register
        </button>
      </form>
    </div>
  );
}

export default App;