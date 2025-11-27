import React from "react";
import "./style/quickViewModal.css";
import { X } from "lucide-react";

export default function QuickViewModal({ isOpen, onClose, image }) {
  if (!isOpen) return null;

  return (
    <div className="qv-overlay" onClick={onClose}>
      <div
        className="qv-content"
        onClick={(e) => e.stopPropagation()} 
      >
        <button className="qv-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <img src={image} alt="product" className="qv-image" />
      </div>
    </div>
  );
}
