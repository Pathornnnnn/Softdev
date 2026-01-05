import { useState } from "react";
import { MdVisibility, MdVisibilityOff, MdEmail } from "react-icons/md";
import "../styles/RegisterPage.css"; // อย่าลืมสร้างไฟล์ CSS นี้นะครับ

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="container">
      {/* ส่วนซ้าย: แบบฟอร์ม Signup (พื้นหลังขาว) */}
      <div className="form-section">
        <h2 className="title">Signup</h2>

        {/* ช่อง Email */}
        <div className="inputBox">
          <input type="email" placeholder="Enter your email" />
          <span className="icon">
            <MdEmail />
          </span>
        </div>

        {/* ช่อง Password */}
        <div className="inputBox">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            autoComplete="new-password"
          />
          <button
            type="button"
            className="eye"
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? <MdVisibility /> : <MdVisibilityOff />}
          </button>
        </div>

        {/* ช่อง Confirm Password (เพิ่มมาใหม่) */}
        <div className="inputBox">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            autoComplete="new-password"
          />
          <button
            type="button"
            className="eye"
            onClick={() => setShowConfirmPassword((v) => !v)}
          >
            {showConfirmPassword ? <MdVisibility /> : <MdVisibilityOff />}
          </button>
        </div>

        <button className="btn-signup">Signup</button>

        <p className="footer-text">
          Already have an account? <span className="link-login">Login</span>
        </p>
      </div>

      {/* ส่วนขวา: ตกแต่งกราฟิก (พื้นหลังแดง) */}
      <div className="banner-section">
        {/* ในรูปจริงเป็น Background ลายคลื่น แต่ที่นี่ใช้ Gradient เดิมของคุณ */}
        <div className="banner-content">
          <h1>Hello, Friend!</h1>
          <h2>Create an account</h2>
          <div className="line" />
        </div>
      </div>
    </div>
  );
}
