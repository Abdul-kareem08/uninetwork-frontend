
import React, { useState, useEffect } from 'react';
import { getStudentTeams } from '../../../api/teamApi';
import { useAuth } from '../../auth/AuthContext';
import './MyTeams.css';

function MyTeams() {
  const { user, loading: authLoading } = useAuth();
  const studentId = user?.userId;

  const [teams, setTeams] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;

    if (!studentId) {
      setLoading(false);
      setError('Unable to identify the logged-in student.');
      return;
    }

    const loadTeams = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getStudentTeams(studentId);

        setTeams(data);
      } catch (error) {
        console.error('Error loading teams:', error);

        setError(
          error.response?.status === 401
            ? 'Authentication required. Please log in again.'
            : 'Failed to load teams.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadTeams();
  }, [studentId, authLoading]);

  // Filter teams
  const filteredTeams = teams.filter(team => {
    if (activeFilter === 'All') return true;

    if (activeFilter === 'Chat Enabled') {
      return team.chatEnabled;
    }

    return !team.chatEnabled;
  });

  // Statistics
  const totalTeams = teams.length;

  const enabledTeams = teams.filter(
    team => team.chatEnabled
  ).length;

  const waitingTeams = teams.filter(
    team => !team.chatEnabled
  ).length;

  const totalMembers = teams.reduce(
    (total, team) => total + (team.members?.length || 0),
    0
  );

  // Format joined date
  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (authLoading) {
    return (
      <div className="no-teams">
        <p>Checking your account...</p>
      </div>
    );
  }

  return (
    <div className="my-teams-page">

      {/* PAGE HEADER */}
      <div className="teams-page-header">
        <div>
          <h2>My Teams</h2>
          <p>
            View and manage the teams and projects
            you participate in.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="teams-stats">

        <div className="team-stat-card">
          <div className="team-stat-icon blue">
            <i className="bi bi-people"></i>
          </div>
          <div>
            <h3>{totalTeams}</h3>
            <p>Total Teams</p>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon green">
            <i className="bi bi-chat-dots"></i>
          </div>
          <div>
            <h3>{enabledTeams}</h3>
            <p>Chat Enabled</p>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon purple">
            <i className="bi bi-hourglass"></i>
          </div>
          <div>
            <h3>{waitingTeams}</h3>
            <p>Waiting Teams</p>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon orange">
            <i className="bi bi-person-check"></i>
          </div>
          <div>
            <h3>{totalMembers}</h3>
            <p>Total Team Members</p>
          </div>
        </div>

      </div>

      {/* SECTION HEADER */}
      <div className="teams-section-header">

        <div>
          <h4>My Team Projects</h4>
          <p>Projects where you are a team member.</p>
        </div>

        <div className="team-filters">

          {['All', 'Chat Enabled', 'Waiting'].map(filter => (
            <button
              key={filter}
              className={
                activeFilter === filter ? 'active' : ''
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="no-teams">
          <p>Loading your teams...</p>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* TEAM CARDS */}
      {!loading && !error && (
        <div className="teams-grid">

          {filteredTeams.map(team => {

            const members = team.members || [];
            const memberCount = members.length;

            const progress = team.teamSize > 0
              ? Math.min(
                  (team.currentMembers / team.teamSize) * 100,
                  100
                )
              : 0;

            return (
              <div
                className="my-team-card"
                key={team.teamId}
              >

                <div className="my-team-card-top">

                  <span className="team-category">
                    Team #{team.teamId}
                  </span>

                  <span
                    className={`team-status ${
                      team.chatEnabled
                        ? 'active'
                        : 'on-hold'
                    }`}
                  >
                    {team.chatEnabled
                      ? 'Chat Enabled'
                      : 'Waiting'}
                  </span>

                </div>

                <h5>{team.projectTitle}</h5>

                <div className="team-role">
                  <span>Your Role</span>
                  <strong>{team.teamRole}</strong>
                </div>

                <div className="team-members-preview">

                  <span>
                    <i className="bi bi-people"></i>
                    {' '}
                    {memberCount} / {team.teamSize} Members
                  </span>

                  <div className="member-name-preview">
                    {members.slice(0, 3).map(member => (
                      <span key={member.userId}>
                        {member.fullName}
                      </span>
                    ))}
                  </div>

                </div>

                <div className="team-progress-area">

                  <div className="team-progress-label">
                    <span>Team Formation</span>
                    <strong>{Math.round(progress)}%</strong>
                  </div>

                  <div className="team-progress-track">
                    <div
                      className="team-progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                </div>

                <button
                  className="view-team-btn"
                  onClick={() => setSelectedTeam(team)}
                >
                  View Team Details
                  <i className="bi bi-arrow-right"></i>
                </button>

              </div>
            );
          })}

        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && filteredTeams.length === 0 && (
        <div className="no-teams">
          <i className="bi bi-people"></i>
          <h5>No teams found</h5>
          <p>No teams available under this filter.</p>
        </div>
      )}

      {/* TEAM DETAILS MODAL */}
      {selectedTeam && (

        <div
          className="team-modal-overlay"
          onClick={() => setSelectedTeam(null)}
        >

          <div
            className="team-details-modal"
            onClick={event => event.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="team-modal-header">

              <div>
                <span className="team-category">
                  Team #{selectedTeam.teamId}
                </span>

                <h4>{selectedTeam.projectTitle}</h4>
              </div>

              <button
                className="team-modal-close"
                onClick={() => setSelectedTeam(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>

            {/* MODAL BODY */}
            <div className="team-modal-body">

              <div className="team-overview-content">

                <div className="your-team-role">
                  <span>Your Role in this Project</span>
                  <strong>{selectedTeam.teamRole}</strong>
                </div>

                <h5>Project Information</h5>

                <p>
                  <strong>Project ID:</strong>{' '}
                  {selectedTeam.projectId}
                </p>

                <p>
                  <strong>Team ID:</strong>{' '}
                  {selectedTeam.teamId}
                </p>

                <h5>
                  Team Members ({selectedTeam.members?.length || 0})
                </h5>

                <div className="team-members-list">

                  {(selectedTeam.members || []).map(member => (

                    <div
                      className="team-member-item"
                      key={member.userId}
                    >

                      <div className="member-avatar">
                        <i className="bi bi-person-fill"></i>
                      </div>

                      <div className="member-information">

                        <strong>
                          {member.fullName || 'Unnamed Member'}
                        </strong>

                        <span>{member.teamRole}</span>

                        <small>
                          Joined: {formatDate(member.joinedAt)}
                        </small>

                      </div>

                    </div>

                  ))}

                  {(!selectedTeam.members ||
                    selectedTeam.members.length === 0) && (
                    <p>No team members found.</p>
                  )}

                </div>

                <h5>Team Formation</h5>

                <p>
                  {selectedTeam.currentMembers} of{' '}
                  {selectedTeam.teamSize} members
                </p>

                <h5>Group Chat</h5>

                <p>
                  {selectedTeam.chatEnabled
                    ? 'Group chat is enabled.'
                    : 'Waiting for team formation to complete.'}
                </p>

              </div>

            </div>

            {/* MODAL FOOTER */}
            <div className="team-modal-footer">

              <button onClick={() => setSelectedTeam(null)}>
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default MyTeams;
