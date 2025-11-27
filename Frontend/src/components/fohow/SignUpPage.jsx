import "./style/SignUpPage.css";
import { Button } from "../ui/button";

export default function SignUpPage() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create an Account</h2>

        <form>
          <label>Full Name</label>
          <input type="text" placeholder="John Doe" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Create a password" required />

          <Button type="submit" className="hidden lg:flex bg-emerald-600 hover:bg-emerald-700 text-white"  
          >
                Sign Up
              </Button>
        </form>

        <p className="auth-link">
          Already have an account? <a href="/signin">Sign In</a>
        </p>
      </div>
    </div>
  );
}
