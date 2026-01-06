import React from "react";
import { IoMdClose } from "react-icons/io";
import "./styles/Notification.css";
import { log } from "../utils/logger";

export type NotificationItem = {
  id: number | string;
  status: string;
  statusColor?: string;
  date: string;
  title: string;
  desc: string;
  sender: string;
};

interface NotificationProps {
  onClose: () => void;
  notifications?: NotificationItem[];
}

const mockNotifications: NotificationItem[] = [
  {
    id: 1,
    status: "รับเรื่องแล้ว",
    statusColor: "red",
    date: "24 Nov 2025 at 13:28",
    title: "งานซ่อมแซม แป้นบาสหอใน ได้ทำการส่งเข้าสู่ระบบเรียบร้อยแล้ว",
    desc: "ระยะเวลาดำเนินการขึ้นอยู่กับงานอาจใช้เวลา 5-30 วันในการดำเนินการ",
    sender: "Admin",
  },
  {
    id: 2,
    status: "กำลังดำเนินการ",
    statusColor: "yellow",
    date: "25 Nov 2025 at 16:19",
    title: "งานซ่อมแซม แป้นบาสหอใน กำลังดำเนินการซ่อมแซม",
    desc: "ระยะเวลาดำเนินการขึ้นอยู่กับงานอาจใช้เวลา 5-30 วันในการดำเนินการ",
    sender: "นายภากร สมแสน",
  },
  {
    id: 3,
    status: "เสร็จสิ้น",
    statusColor: "green",
    date: "25 Nov 2025 at 17:08",
    title: "งานซ่อมแซม แป้นบาสหอใน ได้ทำการส่งเข้าสู่ระบบเรียบร้อยแล้ว",
    desc: "ระยะเวลาดำเนินการขึ้นอยู่กับงานอาจใช้เวลา 5-30 วันในการดำเนินการ",
    sender: "นายภากร สมแสน",
  },
];

const Notification: React.FC<NotificationProps> = ({
  onClose,
  notifications = mockNotifications,
}) => {
  const handleClose = () => {
    try {
      onClose();
    } catch (err) {
      log.error("Notification onClose failed", err);
    }
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="notifications"
    >
      <div className="modal-container">
        {/* Header */}
        <div className="modal-header">
          <h2>Notifications</h2>
          <button
            onClick={handleClose}
            className="close-btn"
            aria-label="close notifications"
            type="button"
          >
            <IoMdClose size={24} />
          </button>
        </div>

        {/* Content List */}
        <div className="modal-body">
          {notifications.length === 0 ? (
            <p className="no-notifications">ไม่มีการแจ้งเตือนใหม่</p>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className="noti-item"
                role="article"
                aria-label={`notification-${item.id}`}
              >
                <div className="noti-top">
                  <span className={`status-badge ${item.statusColor ?? ""}`}>
                    {item.status}
                  </span>
                  <span className="noti-date">{item.date}</span>
                </div>

                <h3 className="noti-title">{item.title}</h3>
                <p className="noti-desc">{item.desc}</p>

                <p className="noti-sender">{item.sender}</p>

                <div className="divider" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notification;
