import { useState } from "react";
import "../styles/Topbar.css";

function Topbar() {

  const [showProfile, setShowProfile] = useState(false);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const [showContactModal, setShowContactModal] = useState(false);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (

    <div className="topbar">

      <div className="topbar-left">

        <h3>Student Management System</h3>

      </div>

      <div className="topbar-right">

        <div className="notification">
          🔔
        </div>

        <div
          className="profile"
          onClick={() => setShowProfile(!showProfile)}
        >

          <div className="profile-img">
            👤
          </div>

          <div>

            <h6>Administrator</h6>

            <small>System Administrator</small>

          </div>

        </div>

        {showProfile && (

          <div className="profile-dropdown">

            <div
              className="dropdown-item"
              onClick={() => {
                setShowProfile(false);
                setShowProfileModal(true);
              }}
            >
              👤 My Profile
            </div>

            <div
              className="dropdown-item"
              onClick={() => {
                setShowProfile(false);
                setShowSettingsModal(true);
              }}
            >
              ⚙ Settings
            </div>

            <div
              className="dropdown-item"
              onClick={() => {
                setShowProfile(false);
                setShowContactModal(true);
              }}
            >
              📧 Contact
            </div>

            <hr />

            <div
              className="dropdown-item logout"
              onClick={() => {
                setShowProfile(false);
                setShowLogoutModal(true);
              }}
            >
              🚪 Logout
            </div>

          </div>

        )}

        {/* ======================
              MY PROFILE MODAL
        ======================= */}

        {showProfileModal && (

          <div className="modal-overlay">

            <div className="profile-modal">

              <div className="profile-header">

                <div className="profile-avatar">
                  👤
                </div>

                <h3>Administrator</h3>

                <p>System Administrator</p>

              </div>

              <div className="profile-body">

                <p><b>Name :</b> ANBUSELVAN S</p>

                <p><b>Role :</b> Administrator</p>

                <p><b>Email :</b> admin@studentms.com</p>

                <p><b>Phone :</b> +91 6383188821</p>

                <p><b>Department :</b> Information Technology</p>

              </div>

              <button
                className="close-btn"
                onClick={() => setShowProfileModal(false)}
              >
                Close
              </button>

            </div>

          </div>

        )}
                {/* ======================
              SETTINGS MODAL
        ======================= */}

        {showSettingsModal && (

          <div className="modal-overlay">

            <div className="profile-modal">

              <div className="profile-header">

                <div className="profile-avatar">
                  ⚙
                </div>

                <h3>Settings</h3>

                <p>Application Preferences</p>

              </div>

              <div className="profile-body">

                <p><b>Theme :</b> Light Mode</p>

                <p><b>Notifications :</b> Enabled</p>

                <p><b>Language :</b> English</p>

                <p><b>Version :</b> 1.0.0</p>

              </div>

              <button
                className="close-btn"
                onClick={() => setShowSettingsModal(false)}
              >
                Close
              </button>

            </div>

          </div>

        )}

        {/* ======================
              CONTACT MODAL
        ======================= */}

        {showContactModal && (

          <div className="modal-overlay">

            <div className="profile-modal">

              <div className="profile-header">

                <div className="profile-avatar">
                  📧
                </div>

                <h3>Contact Us</h3>

                <p>Student Management System</p>

              </div>

              <div className="profile-body">

                <p><b>Email :</b> support@studentms.com</p>

                <p><b>Phone :</b> +91 6383188821</p>

                <p><b>Website :</b> www.studentms.com</p>

                <p><b>Address :</b> Coimbatore, Tamil Nadu</p>

              </div>

              <button
                className="close-btn"
                onClick={() => setShowContactModal(false)}
              >
                Close
              </button>

            </div>

          </div>

        )}        {/* ======================
              LOGOUT MODAL
        ======================= */}

        {showLogoutModal && (

          <div className="modal-overlay">

            <div className="profile-modal">

              <div className="profile-header">

                <div className="profile-avatar">
                  🚪
                </div>

                <h3>Logout</h3>

                <p>Are you sure you want to logout?</p>

              </div>

              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  marginTop: "25px"
                }}
              >

                <button
                  className="close-btn"
                  style={{
                    background: "#6b7280"
                  }}
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="close-btn"
                  style={{
                    background: "#dc2626"
                  }}
                  onClick={() => {

                    alert("Logged Out Successfully");

                    setShowLogoutModal(false);

                  }}
                >
                  Logout
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Topbar;