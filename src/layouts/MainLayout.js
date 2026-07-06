import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/Dashboard.css";

function MainLayout() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <Topbar />

        <div className="content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default MainLayout;