import { Link } from "react-router-dom";
import { useState } from "react";

// Ana's Frozen Products - Register Page
// Matches the clean, minimal aesthetic from the screenshot

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) errs.email = "Email address is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email address.";
    if (!form.mobile.trim()) errs.mobile = "Mobile number is required.";
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.mobile)) errs.mobile = "Invalid mobile number.";
    if (!form.password) errs.password = "Password is required.";
    else if (form.password.length < 8) errs.password = "Password must be at least 8 characters.";
    if (!form.confirmPassword) errs.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match.";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
        fetch("http://127.0.0.1:8000/api/register", {        
          method: "POST",
          headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content || "",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          password: form.password,
          password_confirmation: form.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Laravel validation errors come as { errors: { field: [msg] } }
        if (data.errors) {
          const apiErrors = {};
          Object.entries(data.errors).forEach(([key, msgs]) => {
            apiErrors[key] = msgs[0];
          });
          setErrors(apiErrors);
        } else {
          setErrors({ general: data.message || "Registration failed. Please try again." });
        }
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setErrors({ general: "Network error. Please check your connection." });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.page}>
        <Navbar />
        <div style={styles.container}>
          <div style={styles.successBox}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2c5f8a" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <h2 style={styles.successTitle}>Registration Successful!</h2>
            <p style={styles.successText}>Your account has been created. You can now log in.</p>
            <link href="/login" style={styles.loginLink}>Login to your Account</link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.heading}>REGISTER</h1>

        {errors.general && <div style={styles.errorBanner}>{errors.general}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <FloatingField
            label="Name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <FloatingField
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            required
          />
          <FloatingField
            label="Mobile"
            name="mobile"
            type="tel"
            value={form.mobile}
            onChange={handleChange}
            error={errors.mobile}
            required
          />
          <FloatingField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            required
          />
          <FloatingField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            required
          />

          <p style={styles.privacyText}>
            Your personal data will be used to support your experience throughout this website, to
            manage access to your account, and for other purposes described in our{" "}
            <a href="/privacy-policy" style={styles.privacyLink}>privacy policy</a>.
          </p>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? "REGISTERING..." : "REGISTER"}
          </button>
        </form>

        <p style={styles.loginPrompt}>
          Have an account?{" "}
          <a href="/login" style={styles.loginLinkInline}>Login to your Account</a>
        </p>
      </div>
    </div>
  );
}

// Floating label input field
function FloatingField({ label, name, type, value, onChange, error, required }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div style={styles.fieldWrapper}>
      <div
        style={{
          ...styles.fieldBox,
          borderColor: error ? "#c0392b" : focused ? "#1a1a2e" : "#ccc",
        }}
      >
        <label
          style={{
            ...styles.floatLabel,
            fontSize: isActive ? "11px" : "14px",
            top: isActive ? "6px" : "50%",
            transform: isActive ? "none" : "translateY(-50%)",
            color: error ? "#c0392b" : focused ? "#1a1a2e" : "#888",
          }}
        >
          {label}
          {required && " *"}
        </label>
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.input}
          autoComplete={type === "password" ? "new-password" : "on"}
        />
      </div>
      {error && <span style={styles.fieldError}>{error}</span>}
    </div>
  );
}

// Minimal Navbar matching the screenshot
function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.navInner}>
        <div style={styles.logo}>
          {/* Replace with actual logo img tag */}
          <div style={styles.logoPlaceholder}>ANA'S<br /><span style={{ fontSize: "8px", letterSpacing: "2px" }}>FROZEN PRODUCTS</span></div>
        </div>
        <div style={styles.navLinks}>
          {["HOME", "SHOP", "CART", "ABOUT", "CONTACT"].map((link) => (
            <a key={link} href={`/${link.toLowerCase()}`} style={styles.navLink}>{link}</a>
          ))}
        </div>
        <div style={styles.navIcons}>
          <span style={styles.icon}>🔍</span>
          <span style={styles.icon}>👤</span>
          <span style={styles.icon}>🤍</span>
          <span style={styles.icon}>🛒</span>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f4f0",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    color: "#1a1a1a",
  },
  nav: {
    backgroundColor: "#fff",
    borderBottom: "1px solid #e0e0e0",
    padding: "0 32px",
  },
  navInner: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "70px",
  },
  logo: { display: "flex", alignItems: "center" },
  logoPlaceholder: {
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "1px",
    border: "2px solid #1a1a2e",
    borderRadius: "50%",
    width: "52px",
    height: "52px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    lineHeight: "1.2",
    color: "#1a1a2e",
  },
  navLinks: { display: "flex", gap: "28px" },
  navLink: {
    textDecoration: "none",
    color: "#1a1a1a",
    fontSize: "13px",
    letterSpacing: "1px",
    fontFamily: "'Arial', sans-serif",
    fontWeight: "500",
  },
  navIcons: { display: "flex", gap: "16px", fontSize: "18px" },
  icon: { cursor: "pointer" },

  container: {
    maxWidth: "400px",
    margin: "40px auto 60px",
    padding: "0 20px",
  },
  heading: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "400",
    letterSpacing: "4px",
    borderBottom: "1px solid #1a1a1a",
    paddingBottom: "8px",
    marginBottom: "32px",
    fontFamily: "'Georgia', serif",
  },
  errorBanner: {
    backgroundColor: "#fdecea",
    color: "#c0392b",
    border: "1px solid #f5c6cb",
    borderRadius: "4px",
    padding: "10px 14px",
    marginBottom: "16px",
    fontSize: "14px",
  },
  fieldWrapper: { marginBottom: "16px" },
  fieldBox: {
    position: "relative",
    border: "1px solid #ccc",
    borderRadius: "4px",
    padding: "20px 14px 6px",
    backgroundColor: "#fff",
    transition: "border-color 0.2s",
  },
  floatLabel: {
    position: "absolute",
    left: "14px",
    pointerEvents: "none",
    transition: "all 0.15s ease",
    fontFamily: "'Arial', sans-serif",
    letterSpacing: "0.3px",
  },
  input: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "14px",
    fontFamily: "'Arial', sans-serif",
    color: "#1a1a1a",
    backgroundColor: "transparent",
    padding: 0,
    marginTop: "2px",
    boxSizing: "border-box",
  },
  fieldError: {
    color: "#c0392b",
    fontSize: "12px",
    marginTop: "4px",
    display: "block",
    fontFamily: "'Arial', sans-serif",
  },
  privacyText: {
    fontSize: "12.5px",
    color: "#444",
    textAlign: "justify",
    lineHeight: "1.6",
    margin: "20px 0 24px",
    fontFamily: "'Arial', sans-serif",
  },
  privacyLink: { color: "#1a1a1a" },
  submitBtn: {
    display: "block",
    width: "100%",
    padding: "15px",
    backgroundColor: "#1a1a2e",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    letterSpacing: "2px",
    cursor: "pointer",
    fontFamily: "'Arial', sans-serif",
    fontWeight: "600",
    transition: "background-color 0.2s",
  },
  loginPrompt: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13.5px",
    fontFamily: "'Arial', sans-serif",
    color: "#444",
  },
  loginLinkInline: {
    color: "#1a1a1a",
    fontWeight: "600",
    textDecoration: "underline",
  },
  loginLink: {
    display: "inline-block",
    marginTop: "16px",
    color: "#1a1a2e",
    fontWeight: "bold",
    textDecoration: "underline",
    fontFamily: "'Arial', sans-serif",
  },
  successBox: {
    textAlign: "center",
    padding: "48px 32px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
  },
  successTitle: {
    fontSize: "20px",
    margin: "16px 0 8px",
    letterSpacing: "1px",
  },
  successText: {
    color: "#555",
    fontSize: "14px",
    fontFamily: "'Arial', sans-serif",
  },
};