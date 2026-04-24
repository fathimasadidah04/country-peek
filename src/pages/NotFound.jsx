import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <p>This page does not exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NotFound;