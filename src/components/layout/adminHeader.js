import { FiLogOut } from "react-icons/fi";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import mainLogo from "../../Assests/Logos/main_logo.svg";

const AdminHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLogin");
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="admin-header d-flex align-items-center justify-content-between">
      <div className="admin-head-logo">
        <Link to="/">
          <img src={mainLogo} alt="GeekSouq Logo" className="admin-head-logo-img" />
        </Link>
      </div>
      <button type="button" className="admin-logout-btn d-flex align-items-center" onClick={handleLogout}>
        <FiLogOut className="admin-logout-icon" />
        Logout
      </button>
    </div>
  );
};

export default AdminHeader;
