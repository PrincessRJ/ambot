import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "", general: "" }));
  };

  const validate = () => {
    const errs = {};

    if (!form.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Invalid email address.";
    }

    if (!form.password) {
      errs.password = "Password is required.";
    }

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
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          const apiErrors = {};
          Object.entries(data.errors).forEach(([k, v]) => {
            apiErrors[k] = v[0];
          });
          setErrors(apiErrors);
        } else {
          setErrors({
            general: data.message || "Login failed. Please try again.",
          });
        }
      } else {
        alert("Login successful!");
        window.location.href = "/";
      }
    } catch (err) {
      setErrors({ general: "Network error. Please check your connection." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <Navbar />

      <div style={s.container}>
        <h1 style={s.heading}>LOGIN</h1>

        {errors.general && <div style={s.errorBanner}>{errors.general}</div>}

        <form onSubmit={handleSubmit} noValidate>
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
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          <div style={s.forgotRow}>
            <a href="/forgot-password" style={s.forgotLink}>
              Forgot your password?
            </a>
          </div>

          <button type="submit" style={s.submitBtn} disabled={loading}>
            {loading ? "LOGGING IN..." : "LOG IN"}
          </button>
        </form>

        <p style={s.registerPrompt}>
          No account yet?{" "}
          <Link to="/register" style={s.registerLink}>
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ───────────────── NAVBAR ───────────────── */

function Navbar() {
  return (
    <nav style={s.nav}>
      <div style={s.navInner}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <div style={s.logoBadge}>
            ANA'S<br />
            <span style={{ fontSize: "7px", letterSpacing: "2px" }}>
              FROZEN PRODUCTS
            </span>
          </div>
        </Link>

        <div style={s.navLinks}>
          <Link to="/" style={s.navLink}>HOME</Link>
          <Link to="/shop" style={s.navLink}>SHOP</Link>
          <Link to="/cart" style={s.navLink}>CART</Link>
          <Link to="/about" style={s.navLink}>ABOUT</Link>
          <Link to="/contact" style={s.navLink}>CONTACT</Link>
        </div>

        <div style={s.navIcons}>
          <span style={s.icon}>🔍</span>
          <Link to="/login" style={s.icon}>👤</Link>
          <span style={s.icon}>🤍</span>
          <Link to="/cart" style={s.icon}>🛒</Link>
        </div>
      </div>
    </nav>
  );
}

/* ───────────────── FLOATING INPUT ───────────────── */

function FloatingField({ label, name, type, value, onChange, error, required }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div style={s.fieldWrapper}>
      <div
        style={{
          ...s.fieldBox,
          borderColor: error ? "#c0392b" : focused ? "#1a1a2e" : "#ccc",
        }}
      >
        <label
          style={{
            ...s.floatLabel,
            fontSize: isActive ? "11px" : "14px",
            top: isActive ? "6px" : "50%",
            transform: isActive ? "none" : "translateY(-50%)",
            color: error ? "#c0392b" : focused ? "#1a1a2e" : "#888",
          }}
        >
          {label}{required && " *"}
        </label>

        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={s.input}
          autoComplete={type === "password" ? "current-password" : "email"}
        />
      </div>

      {error && <span style={s.fieldError}>{error}</span>}
    </div>
  );
}

/* ───────────────── STYLES (YOUR ORIGINAL DESIGN KEPT) ───────────────── */

const s = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f4f0",
    fontFamily: "'Georgia', serif",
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

  logoBadge: {
    fontSize: "12px",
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

  navLinks: {
    display: "flex",
    gap: "28px",
  },

  navLink: {
    textDecoration: "none",
    color: "#1a1a1a",
    fontSize: "13px",
    letterSpacing: "1px",
    fontFamily: "'Arial', sans-serif",
    fontWeight: "500",
  },

  navIcons: {
    display: "flex",
    gap: "16px",
    fontSize: "18px",
  },

  icon: {
    cursor: "pointer",
    textDecoration: "none",
    color: "#1a1a1a",
  },

  container: {
    maxWidth: "380px",
    margin: "48px auto 60px",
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
  },

  errorBanner: {
    backgroundColor: "#fdecea",
    color: "#c0392b",
    border: "1px solid #f5c6cb",
    borderRadius: "4px",
    padding: "10px 14px",
    marginBottom: "16px",
    fontSize: "14px",
    fontFamily: "'Arial', sans-serif",
  },

  fieldWrapper: { marginBottom: "16px" },

  fieldBox: {
    position: "relative",
    border: "1px solid #ccc",
    borderRadius: "4px",
    padding: "20px 14px 6px",
    backgroundColor: "#fff",
  },

  floatLabel: {
    position: "absolute",
    left: "14px",
    pointerEvents: "none",
    transition: "all 0.15s ease",
    fontFamily: "'Arial', sans-serif",
  },

  input: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "14px",
    fontFamily: "'Arial', sans-serif",
    backgroundColor: "transparent",
  },

  fieldError: {
    color: "#c0392b",
    fontSize: "12px",
    marginTop: "4px",
    display: "block",
    fontFamily: "'Arial', sans-serif",
  },

  forgotRow: {
    textAlign: "right",
    marginBottom: "20px",
  },

  forgotLink: {
    fontSize: "12.5px",
    color: "#555",
    textDecoration: "underline",
  },

  submitBtn: {
    width: "100%",
    padding: "15px",
    backgroundColor: "#1a1a2e",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    letterSpacing: "2px",
    cursor: "pointer",
  },

  registerPrompt: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13.5px",
  },

  registerLink: {
    color: "#1a1a1a",
    fontWeight: "700",
    textDecoration: "underline",
  },
};