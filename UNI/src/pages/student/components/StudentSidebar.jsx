import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import { getUnreadCount } from '../../../api/notificationApi';
import { useAuth } from '../../auth/AuthContext';

function StudentSidebar({ isOpen, closeSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Pata ID ya mwanafunzi aliye-login kutoka kwenye Session/AuthContext
  const studentId = user?.userId;

  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread notifications count
  const fetchUnreadCount = async () => {
    if (!studentId) return;

    try {
      const response = await getUnreadCount(studentId);
      setUnreadCount(response.unreadCount || 0);
    } catch (error) {
      console.error(
        'Failed to fetch unread notifications:',
        error
      );
    }
  };

  // Fetch count when component loads or studentId changes
  useEffect(() => {
    if (!studentId) return;

    fetchUnreadCount();

    // Refresh count every 30 seconds
    const interval = setInterval(() => {
      fetchUnreadCount();
    }, 30000);

    return () => clearInterval(interval);
  }, [studentId]);

  const handleLogout = async () => {
    closeSidebar();
    await logout();
    navigate('/login', { replace: true });
  };

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/student/dashboard',
      icon: 'bi-speedometer2'
    },
    {
      name: 'My Profile',
      path: '/student/profile',
      icon: 'bi-person'
    },
    {
      name: 'Discovery',
      path: '/student/discovery',
      icon: 'bi-lightbulb'
    },
    {
      name: 'Explore Projects',
      path: '/student/explore',
      icon: 'bi-search'
    },
    {
      name: 'Invitations',
      path: '/student/invitations',
      icon: 'bi-envelope'
    },
    {
      name: 'My Projects',
      path: '/student/my-projects',
      icon: 'bi-folder'
    },
    {
      name: 'My Teams',
      path: '/student/myteams',
      icon: 'bi-people'
    },
    {
      name: 'My Applications',
      path: '/student/my-applications',
      icon: 'bi-send'
    },
    {
      name: 'Messages',
      path: '/student/messages',
      icon: 'bi-chat-dots'
    },
    {
      name: 'Mentorship',
      path: '/student/mentorship',
      icon: 'bi-mortarboard'
    },
    {
      name: 'Notifications',
      path: '/student/notifications',
      icon: 'bi-bell',
      badge: unreadCount
    },
    {
      name: 'Settings',
      path: '/student/settings',
      icon: 'bi-gear'
    }
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      <aside
        className={`student-sidebar ${isOpen ? 'show' : ''}`}
      >

        <div className="sidebar-brand">
          <h4>
            UNI <span>NETWORK</span>
          </h4>
        </div>

        <div className="sidebar-menu">

          <p className="menu-label">
            MAIN MENU
          </p>

          {menuItems.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >

              <i className={`bi ${item.icon}`}></i>

              <span>{item.name}</span>

              {item.badge > 0 && (
                <span className="notification-badge">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}

            </NavLink>

          ))}

          <div className="sidebar-bottom">

            <button
              className="sidebar-link logout-link"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>

          </div>

        </div>

      </aside>
    </>
  );
}

export default StudentSidebar;
