import "./style/SignInPage.css";
import { Button } from "../ui/button";

export default function SignInPage() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign In</h2>

        <form>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />
          <Button type="submit" className="hidden lg:flex bg-emerald-600 hover:bg-emerald-700 text-white">
                Sign In
              </Button>

        </form>

        <p className="auth-link">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
}
