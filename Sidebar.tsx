import { NavLink, useLocation } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { Headphones } from "lucide-react";
import "./Sidebar.css";

import logo from "../../assets/images/logo.svg";

import dashboardIcon from "../../assets/images/dashboard.svg";
import gradeIcon from "../../assets/images/grade-entry.svg";
import classesIcon from "../../assets/images/my-classes.svg";
import attendanceIcon from "../../assets/images/attendance.svg";
import reportsIcon from "../../assets/images/reports.svg";
import settingsIcon from "../../assets/images/settings.svg";
import logoutIcon from "../../assets/images/Logout.svg";
import userIcon from "../../assets/images/user-icon.svg";

type NavItem = {
  title: string;
  path: string | null;
  icon: string | LucideIcon;
  badge?: number;
};

function Sidebar() {
  const location = useLocation();

  const isStudent = location.pathname.startsWith("/student/");
  const isTeacher = location.pathname.startsWith("/teacher/");

  // Student nav items in Figma order
  const studentItems: NavItem[] = [
    { title: "Dashboard", path: "/student/dashboard", icon: dashboardIcon },
    { title: "My Courses", path: null, icon: classesIcon },
    { title: "My Grades", path: "/student/grades", icon: gradeIcon },
    { title: "Attendance", path: "/student/attendance", icon: attendanceIcon },
    { title: "AI Tutor", path: null, icon: Headphones },
    { title: "Early Warning", path: "/student/early-warning", icon: reportsIcon, badge: 2 },
    { title: "My Profile", path: null, icon: userIcon },
    { title: "Settings", path: null, icon: settingsIcon },
  ];

  const teacherItems: NavItem[] = [
    { title: "Dashboard", path: "/teacher/dashboard", icon: dashboardIcon },
    { title: "Grade Entry", path: "/teacher/grades", icon: gradeIcon },
  ];

  const affairsItems: NavItem[] = [
    { title: "Dashboard", path: "/student-affairs/dashboard", icon: dashboardIcon },
    { title: "Grade Entry", path: null, icon: gradeIcon },
    { title: "My Classes", path: null, icon: classesIcon },
    { title: "Attendance", path: "/student-affairs/attendance", icon: attendanceIcon },
    { title: "Reports", path: null, icon: reportsIcon },
    { title: "Settings", path: null, icon: settingsIcon },
  ];

  const menuItems = isStudent ? studentItems : isTeacher ? teacherItems : affairsItems;

  const handleLogout = () => {
    // Logout will be connected to the project's existing authentication.
    console.log("Logout clicked");
  };

  const renderIcon = (icon: NavItem["icon"]) => {
    if (typeof icon === "string") {
      return <img src={icon} alt="" className="nav-icon" />;
    }
    const Icon = icon;
    return <Icon className="nav-icon-svg" aria-hidden="true" />;
  };

  return (
    <aside className="sidebar">
      {/* Decorative bottom art (cap + waves) */}
      <div className="sidebar-art" aria-hidden="true" />

      {/* Logo + Nav */}
      <div className="sidebar-top">
        <div className="sidebar-logo">
          <img src={logo} alt="Smart School" />
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const content = (
              <>
                <span className="nav-icon-wrap">{renderIcon(item.icon)}</span>
                <span className="nav-label">{item.title}</span>
                {item.badge !== undefined && (
                  <span className="nav-badge" aria-label={`${item.badge} alerts`}>
                    {item.badge}
                  </span>
                )}
              </>
            );

            return item.path ? (
              <NavLink
                key={item.title}
                to={item.path}
                end
                className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
              >
                {content}
              </NavLink>
            ) : (
              <div
                key={item.title}
                className="nav-item nav-item-disabled"
                aria-disabled="true"
                title="Coming soon"
              >
                {content}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="sidebar-footer">
        <button type="button" className="sidebar-logout" onClick={handleLogout}>
          <span className="logout-icon-wrap">
            <img src={logoutIcon} alt="" />
          </span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
