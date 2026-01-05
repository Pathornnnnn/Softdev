import React, { useState } from "react";
import { FaSearch, FaBell, FaBullhorn } from "react-icons/fa";
import { useNavigate } from "react-router";
import "../styles/HomePage.css"; // ตรวจสอบ path ไฟล์ CSS ให้ถูกต้องนะ
import NotificationModal from "../Notification"; // ตรวจสอบ path ไฟล์ Notification ให้ถูกต้องนะ

export default function Home() {
  // จำลองข้อมูล Card (Placeholders) จำนวน 12 อันตามรูป
  const items = Array.from({ length: 12 });

  const [showNoti, setShowNoti] = useState(false); // สร้าง State
  const navigate = useNavigate();
  return (
    <div className="home-container">
      {/* ================= Navbar ================= */}
      <nav className="navbar">
        <div className="nav-left">
          {/* โลโก้ (ใช้ Icon แทนรูปจริง) */}
          <div className="logo-circle">
            <FaBullhorn className="logo-icon" />
          </div>

          {/* ช่องค้นหา */}
          <div className="search-bar">
            <input type="text" placeholder="Search here" />
            <FaSearch className="search-icon" />
          </div>
        </div>

        <div className="nav-right">
          <a href="#" className="nav-link active">
            Home
          </a>
          <a href="#" className="nav-link">
            List
          </a>

          {/* แก้ไข: เพิ่ม onClick เพื่อเปิด Modal */}
          <div
            className="notification"
            onClick={() => setShowNoti(true)}
            style={{ cursor: "pointer" }}
          >
            <FaBell />
            <span className="dot"></span>
          </div>

          <button className="btn-signin" onClick={() => navigate("/login")}>
            Sign in
          </button>
          <button className="btn-signup" onClick={() => navigate("/register")}>
            Sign up
          </button>
        </div>
      </nav>

      {/* ================= Banner ================= */}
      <header className="banner">
        <div className="banner-overlay">
          <button className="btn-report" onClick={() => navigate("/report")}>
            Report
          </button>
        </div>
      </header>

      {/* ================= Main Content ================= */}
      <div className="main-layout">
        {/* Sidebar (Filters) */}
        <aside className="sidebar">
          <div className="filter-group">
            <h3>สถานที่</h3>
            <label>
              <input type="checkbox" /> อาคาร ECC
            </label>
            <label>
              <input type="checkbox" /> อาคารพระเทพ
            </label>
            <label>
              <input type="checkbox" /> อาคาร 12 ชั้น
            </label>
          </div>

          <div className="filter-group">
            <h3>สถานะ</h3>
            <label>
              <input type="checkbox" /> รับเรื่องแล้ว
            </label>
            <label>
              <input type="checkbox" /> กำลังดำเนินการ
            </label>
            <label>
              <input type="checkbox" /> เสร็จสิ้น
            </label>
          </div>

          <div className="filter-group">
            <h3>เรียง</h3>
            <label>
              <input type="checkbox" /> เก่า - ใหม่
            </label>
            <label>
              <input type="checkbox" /> ใหม่ - เก่า
            </label>
          </div>
        </aside>

        {/* Grid Content */}
        <main className="content">
          <h2 className="section-title">รายการแจ้งซ่อมทั้งหมด |</h2>

          <div className="grid-container">
            {items.map((_, index) => (
              <div key={index} className="card-placeholder"></div>
            ))}
          </div>
        </main>
      </div>

      {/* ================= Footer ================= */}
      <footer className="footer">
        <p>
          © 2025 Example University | ติดต่อ: 0-1234-5678 | Email:
          info@example.ac.th
        </p>
      </footer>

      {/* ================= Notification Modal ================= */}
      {/* แก้ไข: เพิ่มการแสดงผล Modal เมื่อ showNoti เป็น true */}
      {showNoti && <NotificationModal onClose={() => setShowNoti(false)} />}
    </div>
  );
}
