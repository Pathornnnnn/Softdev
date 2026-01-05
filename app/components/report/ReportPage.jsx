import React, { useState } from "react";
import { FaSearch, FaBell, FaBullhorn, FaCamera } from "react-icons/fa";
import { Link } from "react-router"; // หรือ 'react-router-dom' ตามเวอร์ชั่นที่คุณใช้
import "../styles/ReportPage.css";

export default function ReportPage() {
  // Mockup User ID (สถานะล็อกอินแล้ว)
  const userId = "67015155";

  return (
    <div className="report-page-container">
      {/* ================= Navbar (Logged In State) ================= */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="logo-circle">
            <FaBullhorn className="logo-icon" />
          </Link>

          <div className="search-bar">
            <input type="text" placeholder="Search here" />
            <FaSearch className="search-icon" />
          </div>
        </div>

        <div className="nav-right">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/list" className="nav-link">
            List
          </Link>

          <div className="notification">
            <FaBell />
            <span className="dot"></span>
          </div>

          {/* ปุ่ม User ID สีแดง แสดงว่าล็อกอินแล้ว */}
          <button className="btn-user-id">{userId}</button>
        </div>
      </nav>

      {/* ================= Banner ================= */}
      <div className="report-banner">
        {/* ใช้ CSS Gradient ทำพื้นหลังลายคลื่นสีแดง */}
      </div>

      {/* ================= Form Content ================= */}
      <div className="report-content-wrapper">
        <div className="form-card">
          {/* Upload Image Section */}
          <div className="upload-section">
            <div className="upload-placeholder">
              <span>อัพโหลดรูปภาพ</span>
            </div>
          </div>

          {/* Form Inputs */}
          <form className="report-form">
            <div className="input-group">
              <input
                type="text"
                className="form-input"
                placeholder="ชื่องาน*"
              />
            </div>

            <div className="input-group">
              <select className="form-input select-input">
                <option value="" disabled selected>
                  ประเภทการรายงาน*
                </option>
                <option value="electric">ไฟฟ้า / หลอดไฟ</option>
                <option value="water">ประปา / ท่อรั่ว</option>
                <option value="building">อาคาร / สถานที่</option>
                <option value="other">อื่นๆ</option>
              </select>
            </div>

            <div className="input-group">
              <textarea
                className="form-input textarea-input"
                placeholder="สถานที่และรายละเอียด*"
                rows="4"
              ></textarea>
            </div>

            <div className="input-group">
              <input
                type="tel"
                className="form-input"
                placeholder="เบอร์ติดต่อ*"
              />
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button type="button" className="btn-confirm">
                ยืนยัน
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ================= Footer ================= */}
      <footer className="footer">
        <p>
          © 2025 Example University | ติดต่อ: 0-1234-5678 | Email:
          info@example.ac.th
        </p>
      </footer>
    </div>
  );
}
