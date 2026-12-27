import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

function StudentNavbar({ onMenuClick }) {
  const location = useLocation();
  const { user } = useAuth();

  // Tengeneza jina kamili na herufi za mwanzo (initials) kutoka kwenye taarifa za user
  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Student';
  const initials = user
    ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase()
    : 'ST';

  const pageNames = {
    '/student/dashboard': 'Dashboard',
    '/student/profile': 'My Profile',
    '/student/discovery': 'Discovery',
    '/student/explore': 'Explore Projects',
    '/student/explore-projects': 'Explore Projects',
    '/student/invitations': 'Invitations',
    '/student/my-projects': 'My Projects',
    '/student/myteams': 'My Teams',
    '/student/teams': 'My Teams',
    '/student/my-applications': 'My Applications',
    '/student/messages': 'Messages',
    '/student/mentorship': 'Mentorship',
    '/student/notifications': 'Notifications',
    '/student/settings': 'Settings'
  };

  const activePage = pageNames[location.pathname] || 'Dashboard';

  return (
    <nav className="student-navbar">

      <div className="navbar-left">

        <button
          className="menu-toggle"
          onClick={onMenuClick}
        >
          <i className="bi bi-list"></i>
        </button>

        <h5>{activePage}</h5>

      </div>

      <div className="navbar-right">

        <button className="navbar-icon">
          <i className="bi bi-search"></i>
        </button>

        <button className="navbar-icon notification-button">
          <i className="bi bi-bell"></i>
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-user">

          <div className="user-avatar">{initials}</div>

          <div className="user-info">
            <strong>{fullName}</strong>
            <small className="text-capitalize">{user?.role?.toLowerCase() || 'Student'}</small>
          </div>

          <i className="bi bi-chevron-down"></i>

        </div>

      </div>

    </nav>
  );
}

export default StudentNavbar;
