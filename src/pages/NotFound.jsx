import { Link } from "react-router-dom";

import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <h1>Page not found</h1>
      <p>We couldn't find the page you're looking for.</p>
      <Link to="/">Return to Home</Link>
    </main>
  );
}

export default NotFound;