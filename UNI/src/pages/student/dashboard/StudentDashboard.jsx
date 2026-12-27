
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getStudentDashboard,
  getStudentRecentProjects
} from '../../../api/studentApi';
import { useAuth } from '../../auth/AuthContext';
import './Dashboard.css';

function StudentDashboard() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const studentName = user
    ? `${user.firstName || ''} ${user.lastName || ''}`.trim()
    : 'Student';

  const university = user?.university || 'University not available';

  const registrationNumber =
    user?.registrationNumber || 'Not provided';

  const [dashboardData, setDashboardData] = useState({
    totalApplications: 0,
    totalInvitations: 0,
    totalProjects: 0,
    totalTeams: 0,
    unreadNotifications: 0
  });

  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const [error, setError] = useState('');
  const [projectsError, setProjectsError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      if (authLoading) return;

      if (!user?.userId) {
        setLoading(false);
        setProjectsLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        const data = await getStudentDashboard(user.userId);
        setDashboardData(data);
      } catch (err) {
        console.error('Dashboard error:', err);

        setError(
          err.response?.data?.message ||
          'Unable to load dashboard information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [user?.userId, authLoading]);

  // Fetch real recent projects from backend
  useEffect(() => {
    const fetchRecentProjects = async () => {
      if (authLoading) return;

      if (!user?.userId) {
        setProjects([]);
        setProjectsLoading(false);
        return;
      }

      try {
        setProjectsLoading(true);
        setProjectsError('');

        const data = await getStudentRecentProjects(user.userId);

        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Recent projects error:', err);

        setProjectsError(
          err.response?.data?.message ||
          'Unable to load recent projects.'
        );
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchRecentProjects();
  }, [user?.userId, authLoading]);

  const statistics = [
    {
      title: 'My Projects',
      number: dashboardData.totalProjects,
      icon: 'bi-folder',
      color: 'blue'
    },
    {
      title: 'My Teams',
      number: dashboardData.totalTeams,
      icon: 'bi-people',
      color: 'green'
    },
    {
      title: 'Invitations',
      number: dashboardData.totalInvitations,
      icon: 'bi-envelope',
      color: 'orange'
    },
    {
      title: 'My Applications',
      number: dashboardData.totalApplications,
      icon: 'bi-file-earmark-text',
      color: 'purple'
    },
    {
      title: 'Unread Notifications',
      number: dashboardData.unreadNotifications,
      icon: 'bi-bell',
      color: 'blue'
    }
  ];

  return (
    <div className="dashboard">

      {/* WELCOME SECTION */}
      <div className="welcome-section">
        <div>
          <h2>Welcome back, {studentName}! 👋</h2>

          <p>
            Continue your journey of connecting, collaborating
            and innovating with students across universities.
          </p>

          <small>
            <i className="bi bi-building me-2"></i>
            {university}
          </small>

          <br />

          <small>
            <i className="bi bi-card-text me-2"></i>
            {registrationNumber}
          </small>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/student/discovery')}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Create Project
        </button>
      </div>

      {/* STATISTICS */}
      {authLoading || loading ? (
        <div className="text-center p-4">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading dashboard...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger">
          {error}
        </div>
      ) : (
        <div className="row g-4 mb-4">
          {statistics.map((item, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="stat-card">
                <div className={`stat-icon ${item.color}`}>
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <div>
                  <h3>{item.number}</h3>
                  <p>{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RECENT PROJECTS - REAL DATABASE DATA */}
      <div className="dashboard-section">
        <div className="section-heading">
          <h4>Recent Projects</h4>

          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => navigate('/student/my-projects')}
          >
            View All
          </button>
        </div>

        {authLoading || projectsLoading ? (
          <div className="text-center p-4">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2">Loading recent projects...</p>
          </div>
        ) : projectsError ? (
          <div className="alert alert-danger">
            {projectsError}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center p-4">
            <i className="bi bi-folder2-open fs-1 text-secondary"></i>

            <h5 className="mt-3">No Projects Yet</h5>

            <p className="text-muted">
              You haven't created or joined any projects yet.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate('/student/discovery')}
            >
              <i className="bi bi-plus-lg me-2"></i>
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="row g-3">
            {projects.map((project) => (
              <div
                className="col-lg-4 col-md-6"
                key={project.projectId}
              >
                <div className="project-card">

                  <span className="project-category">
                    {project.category || 'General'}
                  </span>

                  <h5>{project.title}</h5>

                  <div className="project-info">
                    <span>
                      <i className="bi bi-people me-1"></i>
                      {project.members ?? 0} Members
                    </span>

                    <span className="project-status">
                      {project.status || 'Unknown'}
                    </span>
                  </div>

                  <button
                    className="btn btn-outline-primary btn-sm w-100 mt-3"
                    onClick={() => navigate('/student/my-projects')}
                  >
                    View Project
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RECENT ACTIVITIES - SAMPLE DATA FOR NOW */}
      <div className="dashboard-section mt-4">
        <h4>Recent Activities</h4>

        <div className="activity-card">
          <div className="activity-item">
            <i className="bi bi-envelope-check"></i>
            <div>
              <strong>New Invitation Received</strong>
              <p>You received a project collaboration invitation.</p>
            </div>
          </div>

          <div className="activity-item">
            <i className="bi bi-people"></i>
            <div>
              <strong>Team Created</strong>
              <p>You joined a new collaboration team.</p>
            </div>
          </div>

          <div className="activity-item">
            <i className="bi bi-lightbulb"></i>
            <div>
              <strong>New Opportunity</strong>
              <p>A project matching your skills is available.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default StudentDashboard;
