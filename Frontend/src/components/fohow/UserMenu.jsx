import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { User } from "lucide-react";
import "./style/UserMenu.css";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="user-menu-container" ref={menuRef}>
      <button className="user-icon-btn" onClick={() => setOpen(!open)}>
        <User className="h-5 w-5" />
      </button>

      {open && (
        <div className="user-dropdown">
          <Link to="/signin" className="dropdown-item">Sign In</Link>
          <Link to="/signup" className="dropdown-item">Sign Up</Link>
        </div>
      )}
    </div>
  );
}
