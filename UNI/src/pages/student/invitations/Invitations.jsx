
import React, { useState, useEffect, useCallback } from 'react';
import './Invitations.css';

import {
  getStudentInvitations,
  respondToInvitation
} from '../../../api/invitationApi';

import { useAuth } from '../../auth/AuthContext';

function Invitations() {
  const { user, loading: authLoading } = useAuth();
  const studentId = user?.userId;

  const [invitations, setInvitations] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedInvitation, setSelectedInvitation] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processingId, setProcessingId] = useState(null);
  const [actionMessage, setActionMessage] = useState('');

  // Fetch invitations from backend
  const fetchInvitations = useCallback(async () => {
    if (!studentId) return;

    try {
      setLoading(true);
      setError('');

      const data = await getStudentInvitations(studentId);

      const formattedInvitations = data.map(item => ({
        id: item.invitationId,
        projectId: item.projectId,

        title: item.title || 'Untitled Project',

        owner: item.ownerName || 'Unknown Owner',

        university: item.ownerUniversityId
          ? `University ID: ${item.ownerUniversityId}`
          : 'University not available',

        category: item.category || 'General',

        description: item.description || '',

        objectives: [],

        howItWorks: item.howItWorks || '',

        requiredSkills: item.requiredSkills || [],

        matchedSkills: [],

        responsibilities:
          'Your responsibilities will be discussed with the project owner.',

        teamMembers: item.teamMembers || [],

        teamSize: item.teamSize || 0,

        currentMembers: item.currentMembers || 0,

        status: item.status
          ? item.status.charAt(0) +
            item.status.slice(1).toLowerCase()
          : 'Pending',

        date: item.sentAt
          ? new Date(item.sentAt).toLocaleDateString()
          : 'Date unavailable'
      }));

      setInvitations(formattedInvitations);

    } catch (err) {
      console.error('Failed to fetch invitations:', err);

      setError(
        err.response?.data?.message ||
        'Failed to load invitations. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  }, [studentId]);

  // Load invitations after authentication is ready
  useEffect(() => {
    if (authLoading) return;

    if (!studentId) {
      setLoading(false);
      setError('Unable to identify the logged-in student.');
      return;
    }

    fetchInvitations();
  }, [authLoading, studentId, fetchInvitations]);

  // Invitation counts
  const counts = {
    All: invitations.length,

    Pending: invitations.filter(
      item => item.status === 'Pending'
    ).length,

    Accepted: invitations.filter(
      item => item.status === 'Accepted'
    ).length,

    Rejected: invitations.filter(
      item => item.status === 'Rejected'
    ).length
  };

  // Filter invitations
  const filteredInvitations =
    activeTab === 'All'
      ? invitations
      : invitations.filter(
          item => item.status === activeTab
        );

  // Open project details
  const openDetails = (invitation) => {
    setSelectedInvitation(invitation);
  };

  // Close modal
  const closeDetails = () => {
    if (processingId !== null) return;

    setSelectedInvitation(null);
  };

  // Accept or reject invitation
  const handleInvitationResponse = async (invitation, accepted) => {
    if (!studentId) {
      setError('Unable to identify the logged-in student.');
      return;
    }

    try {
      setProcessingId(invitation.id);
      setError('');
      setActionMessage('');

      const message = accepted
        ? 'I am happy to join this project.'
        : 'I am not available to join this project.';

      const response = await respondToInvitation(
        invitation.id,
        studentId,
        accepted,
        message
      );

      setActionMessage(
        typeof response === 'string'
          ? response
          : accepted
            ? 'Invitation accepted successfully.'
            : 'Invitation rejected successfully.'
      );

      setSelectedInvitation(null);

      // Refresh invitations from backend
      await fetchInvitations();

    } catch (err) {
      console.error('Failed to respond to invitation:', err);

      setError(
        err.response?.data?.message ||
        'Failed to process your response. Please try again.'
      );

    } finally {
      setProcessingId(null);
    }
  };

  const acceptInvitation = (invitation) => {
    handleInvitationResponse(invitation, true);
  };

  const rejectInvitation = (invitation) => {
    handleInvitationResponse(invitation, false);
  };

  if (authLoading) {
    return (
      <div className="invitations-page">
        <p className="text-center">Checking your account...</p>
      </div>
    );
  }

  return (
    <div className="invitations-page">

      {/* Page Header */}
      <div className="invitations-header">

        <div>
          <h2>My Invitations</h2>

          <p>
            Review project invitations and decide which teams you want to join.
          </p>
        </div>

        <div className="invitation-total">

          <i className="bi bi-envelope-paper"></i>

          <div>
            <strong>{counts.Pending}</strong>
            <span>Pending invitations</span>
          </div>

        </div>

      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center">
          Loading invitations...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* Success Message */}
      {actionMessage && (
        <div className="alert alert-success">
          {actionMessage}
        </div>
      )}

      {!loading && !error && (

        <>

          {/* Invitation Tabs */}
          <div className="invitation-tabs">

            {['All', 'Pending', 'Accepted', 'Rejected'].map(tab => (

              <button
                key={tab}
                className={`invitation-tab ${
                  activeTab === tab ? 'active' : ''
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                <span>{counts[tab]}</span>
              </button>

            ))}

          </div>

          {/* Invitation List */}
          <div className="invitations-list">

            {filteredInvitations.length === 0 ? (

              <div className="invitation-empty">

                <i className="bi bi-envelope-open"></i>

                <h4>
                  No {activeTab.toLowerCase()} invitations
                </h4>

                <p>
                  Invitations matching this category will appear here.
                </p>

              </div>

            ) : (

              filteredInvitations.map(invitation => (

                <div
                  className="invitation-card"
                  key={invitation.id}
                >

                  <div className="invitation-card-top">

                    <div className="invitation-project-icon">
                      <i className="bi bi-folder2-open"></i>
                    </div>

                    <span
                      className={`invitation-status ${invitation.status.toLowerCase()}`}
                    >
                      {invitation.status}
                    </span>

                  </div>

                  <div className="invitation-project-info">

                    <span className="invitation-category">
                      {invitation.category}
                    </span>

                    <h3>{invitation.title}</h3>

                    <p className="invitation-description">
                      {invitation.description}
                    </p>

                  </div>

                  {/* Project Owner */}
                  <div className="invitation-owner">

                    <div className="owner-avatar">
                      {invitation.owner.charAt(0)}
                    </div>

                    <div>
                      <strong>{invitation.owner}</strong>
                      <span>{invitation.university}</span>
                    </div>

                  </div>

                  {/* Required Skills */}
                  <div className="invitation-skills">

                    <strong>Required Skills</strong>

                    <div className="invitation-skill-list">

                      {invitation.requiredSkills.length > 0 ? (

                        invitation.requiredSkills.map(skill => (
                          <span key={skill}>{skill}</span>
                        ))

                      ) : (

                        <span>No skills listed</span>

                      )}

                    </div>

                  </div>

                  {/* Card Footer */}
                  <div className="invitation-card-footer">

                    <span>
                      <i className="bi bi-calendar3"></i>
                      {' '}{invitation.date}
                    </span>

                    <button
                      className="invitation-details-btn"
                      onClick={() => openDetails(invitation)}
                    >
                      View Details
                      <i className="bi bi-arrow-right"></i>
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </>

      )}

      {/* Project Details Modal */}
      {selectedInvitation && (

        <div
          className="invitation-modal-overlay"
          onClick={closeDetails}
        >

          <div
            className="invitation-modal"
            onClick={event => event.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="invitation-modal-header">

              <div>
                <span>PROJECT INVITATION</span>
                <h3>{selectedInvitation.title}</h3>
              </div>

              <button
                className="invitation-close-btn"
                onClick={closeDetails}
                disabled={processingId === selectedInvitation.id}
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>

            <div className="invitation-modal-body">

              {/* About Project */}
              <section className="invitation-detail-section">

                <h4>About the Project</h4>

                <p>{selectedInvitation.description}</p>

              </section>

              {/* Project Objectives */}
              <section className="invitation-detail-section">

                <h4>Project Objectives</h4>

                {selectedInvitation.objectives.length > 0 ? (

                  <ul>
                    {selectedInvitation.objectives.map(
                      (objective, index) => (
                        <li key={index}>{objective}</li>
                      )
                    )}
                  </ul>

                ) : (

                  <p>
                    Project objectives have not been provided yet.
                  </p>

                )}

              </section>

              {/* How Project Works */}
              <section className="invitation-detail-section">

                <h4>How the Project Works</h4>

                <p>
                  {selectedInvitation.howItWorks ||
                    'Information not available.'}
                </p>

              </section>

              {/* Required Skills */}
              <section className="invitation-detail-section">

                <h4>Required Skills</h4>

                <div className="invitation-skill-list">

                  {selectedInvitation.requiredSkills.length > 0 ? (

                    selectedInvitation.requiredSkills.map(skill => (
                      <span key={skill}>{skill}</span>
                    ))

                  ) : (

                    <span>No skills listed</span>

                  )}

                </div>

              </section>

              {/* Matched Skills */}
              <section className="invitation-detail-section">

                <h4>Why You Were Selected</h4>

                {selectedInvitation.matchedSkills.length > 0 ? (

                  <div className="invitation-skill-list">

                    {selectedInvitation.matchedSkills.map(skill => (

                      <span
                        className="matched-skill"
                        key={skill}
                      >
                        <i className="bi bi-check-circle"></i>
                        {' '}{skill}
                      </span>

                    ))}

                  </div>

                ) : (

                  <p>
                    Matching skill details are not available yet.
                  </p>

                )}

              </section>

              {/* Responsibilities */}
              <section className="invitation-detail-section">

                <h4>Your Expected Responsibilities</h4>

                <p>{selectedInvitation.responsibilities}</p>

              </section>

              {/* Project Owner */}
              <section className="invitation-detail-section">

                <h4>Project Owner</h4>

                <div className="invitation-owner">

                  <div className="owner-avatar">
                    {selectedInvitation.owner.charAt(0)}
                  </div>

                  <div>
                    <strong>{selectedInvitation.owner}</strong>
                    <span>{selectedInvitation.university}</span>
                  </div>

                </div>

              </section>

              {/* Team Information */}
              <section className="invitation-detail-section">

                <h4>Team Information</h4>

                <p>
                  Current team members: {selectedInvitation.currentMembers}
                  {' / '}
                  {selectedInvitation.teamSize}
                </p>

                <div className="team-members-list">

                  {selectedInvitation.teamMembers.length > 0 ? (

                    selectedInvitation.teamMembers.map(member => (

                      <div
                        className="team-member-item"
                        key={member.userId}
                      >

                        <div className="owner-avatar">
                          {member.fullName.charAt(0)}
                        </div>

                        <div>
                          <strong>{member.fullName}</strong>
                          <span>{member.teamRole}</span>
                        </div>

                      </div>

                    ))

                  ) : (

                    <p>No team members available.</p>

                  )}

                </div>

              </section>

            </div>

            {/* Modal Footer */}
            {selectedInvitation.status === 'Pending' && (

              <div className="invitation-modal-footer">

                <p>
                  Make sure you understand the project before making your
                  decision.
                </p>

                <div className="invitation-action-buttons">

                  <button
                    className="reject-invitation-btn"
                    onClick={() => rejectInvitation(selectedInvitation)}
                    disabled={processingId === selectedInvitation.id}
                  >
                    <i className="bi bi-x-circle"></i>
                    {' '}Reject
                  </button>

                  <button
                    className="accept-invitation-btn"
                    onClick={() => acceptInvitation(selectedInvitation)}
                    disabled={processingId === selectedInvitation.id}
                  >
                    <i className="bi bi-check-circle"></i>
                    {' '}

                    {processingId === selectedInvitation.id
                      ? 'Processing...'
                      : 'Accept Invitation'}

                  </button>

                </div>

              </div>

            )}

            {selectedInvitation.status !== 'Pending' && (

              <div className="invitation-modal-footer">

                <p>
                  You have {selectedInvitation.status.toLowerCase()} this
                  invitation.
                </p>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default Invitations;
