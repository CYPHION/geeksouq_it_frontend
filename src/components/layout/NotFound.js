import { useNavigate } from "react-router-dom";
import Seo from "../base/seo";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <Seo title="Page Not Found" noIndex />
      <div className="not-found-content">
        <h1 className="not-found-code">404</h1>
        <h2 className="not-found-title">Oops! Page Not Found</h2>
        <p className="not-found-text">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="not-found-actions">
          <button type="button" className="not-found-btn secondary" onClick={() => navigate(-1)}>
            Go Back
          </button>
          <button type="button" className="not-found-btn primary" onClick={() => navigate("/")}>
            Go to Homepage
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
