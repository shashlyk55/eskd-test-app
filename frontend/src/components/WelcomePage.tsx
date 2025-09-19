import { Link } from "react-router-dom";
import "./WelcomePage.css";

export const WelcomePage = () => {
  return (
    <div className="welcome-container">
      <h3>Welcome!</h3>
      <Link to="/messages" className="send-msg-link">
        Send Message
      </Link>
    </div>
  );
};
