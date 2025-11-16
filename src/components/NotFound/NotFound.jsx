import "./index.css"
import { Link } from "react-router-dom";
function NotFound() {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Không có nha bro Hẹ Hẹ Hẹ.</p>
      <Link to="/">Go Back Home</Link>
    </div>
  );
}
export default NotFound