import React from "react";
import "./style/BecomeMemberModal.css";
import { X } from "lucide-react";
import { Button } from "../ui/button";

export default function BecomeMemberModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="member-modal-overlay" onClick={onClose}>
      <div
        className="member-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button className="member-modal-close" onClick={onClose}>
          <X size={22} />
        </button>

        <h2 className="member-modal-title">Join My Team Today</h2>
        <p className="member-modal-subtitle">
          Fill in your information to become a registered member.
        </p>

        <form className="member-modal-form">

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" required placeholder="Your full name" />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" required placeholder="0712345678" />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" required placeholder="example@gmail.com" />
          </div>

          <div className="form-group">
            <label>County / Location</label>
            <input type="text" required placeholder="e.g. Nairobi, Meru" />
          </div>

          <div className="form-group">
            <label>Age Group</label>
            <select required>
              <option value="">Select age group</option>
              <option>18 - 24</option>
              <option>25 - 34</option>
              <option>35 - 44</option>
              <option>45 - 60</option>
              <option>60+</option>
            </select>
          </div>

          <div className="form-group">
            <label>Reason for Joining</label>
            <textarea
              rows="3"
              required
              placeholder="Tell us why you want to join..."
            ></textarea>
          </div>

          <Button type="submit" className="member-modal-submit">
            Submit Application
          </Button>
        </form>
      </div>
    </div>
  );
}
