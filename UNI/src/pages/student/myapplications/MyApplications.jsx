
import React, { useState } from 'react';
import './MyApplications.css';

const sampleApplications = [
  {
    id: 1,
    projectTitle: 'Smart Campus Management System',
    category: 'Technology',
    university: 'UDSM',
    owner: 'Amina Hassan',
    appliedDate: '05 Dec 2026',
    status: 'Pending',
    description:
      'A system designed to improve university services through digital management.',
    requiredSkills: ['React', 'JavaScript', 'Database'],
    motivation:
      'I am interested in contributing my frontend development and database skills to this project.'
  },
  {
    id: 2,
    projectTitle: 'Online Learning Platform',
    category: 'Education',
    university: 'SUZA',
    owner: 'Mary James',
    appliedDate: '03 Dec 2026',
    status: 'Accepted',
    description:
      'A platform that connects students and teachers through online learning resources.',
    requiredSkills: ['React', 'CSS', 'UI Design'],
    motivation:
      'I would like to contribute to building a useful learning platform for university students.'
  },
  {
    id: 3,
    projectTitle: 'Hospital Management System',
    category: 'Healthcare',
    university: 'ARU',
    owner: 'David Peter',
    appliedDate: '01 Dec 2026',
    status: 'Rejected',
    description:
      'A digital system for managing patient records and hospital appointments.',
    requiredSkills: ['Java', 'Database', 'Networking'],
    motivation:
      'I have an interest in healthcare technology and would like to contribute my database skills.'
  },
  {
    id: 4,
    projectTitle: 'Student Career Guidance',
    category: 'Research',
    university: 'NM-AIST',
    owner: 'Grace Ali',
    appliedDate: '28 Nov 2026',
    status: 'Pending',
    description:
      'A platform connecting university students with career mentors and opportunities.',
    requiredSkills: ['Research', 'Communication', 'React'],
    motivation:
      'I want to participate in research and help develop a platform that supports students.'
  }
];

function MyApplications() {
  const [applications] = useState(sampleApplications);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications =
    activeFilter === 'All'
      ? applications
      : applications.filter(
          application => application.status === activeFilter
        );

  const totalApplications = applications.length;

  const pendingCount = applications.filter(
    application => application.status === 'Pending'
  ).length;

  const acceptedCount = applications.filter(
    application => application.status === 'Accepted'
  ).length;

  const rejectedCount = applications.filter(
    application => application.status === 'Rejected'
  ).length;

  const getStatusClass = status => {
    return status.toLowerCase();
  };

  return (
    <div className="my-applications-page">

      {/* PAGE HEADER */}
      <div className="applications-header">
        <div>
          <h2>My Applications</h2>
          <p>
            Track the projects you have applied to join and their responses.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="applications-stats">

        <div className="application-stat-card">
          <div className="application-stat-icon blue">
            <i className="bi bi-send"></i>
          </div>
          <div>
            <h3>{totalApplications}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon orange">
            <i className="bi bi-clock-history"></i>
          </div>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon green">
            <i className="bi bi-check-circle"></i>
          </div>
          <div>
            <h3>{acceptedCount}</h3>
            <p>Accepted</p>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="application-stat-icon red">
            <i className="bi bi-x-circle"></i>
          </div>
          <div>
            <h3>{rejectedCount}</h3>
            <p>Rejected</p>
          </div>
        </div>

      </div>

      {/* APPLICATION SECTION */}
      <div className="applications-section">

        <div className="applications-section-header">
          <div>
            <h4>Submitted Applications</h4>
            <p>View the status of each project application.</p>
          </div>

          {/* FILTERS */}
          <div className="application-filters">
            {['All', 'Pending', 'Accepted', 'Rejected'].map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* APPLICATION CARDS */}
        <div className="applications-list">

          {filteredApplications.map(application => (
            <div className="application-card" key={application.id}>

              <div className="application-card-main">

                <div className="application-project-icon">
                  <i className="bi bi-folder2-open"></i>
                </div>

                <div className="application-project-info">
                  <div className="application-title-row">
                    <h5>{application.projectTitle}</h5>

                    <span
                      className={`application-status ${getStatusClass(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>
                  </div>

                  <div className="application-meta">
                    <span>
                      <i className="bi bi-building"></i>
                      {application.university}
                    </span>

                    <span>
                      <i className="bi bi-person"></i>
                      Owner: {application.owner}
                    </span>

                    <span>
                      <i className="bi bi-calendar3"></i>
                      {application.appliedDate}
                    </span>
                  </div>

                  <span className="application-category">
                    {application.category}
                  </span>
                </div>

              </div>

              <div className="application-card-footer">
                <p>
                  <strong>Required Skills:</strong>{' '}
                  {application.requiredSkills.join(', ')}
                </p>

                <button
                  className="view-application-btn"
                  onClick={() => setSelectedApplication(application)}
                >
                  View Details
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>

            </div>
          ))}

        </div>

        {/* EMPTY STATE */}
        {filteredApplications.length === 0 && (
          <div className="no-applications">
            <i className="bi bi-send"></i>
            <h5>No Applications Found</h5>
            <p>
              You do not have any applications under this status.
            </p>
          </div>
        )}

      </div>

      {/* APPLICATION DETAILS MODAL */}
      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-details-modal"
            onClick={event => event.stopPropagation()}
          >

            <div className="application-modal-header">
              <div>
                <span className="application-category">
                  {selectedApplication.category}
                </span>

                <h4>{selectedApplication.projectTitle}</h4>

                <span
                  className={`application-status ${getStatusClass(
                    selectedApplication.status
                  )}`}
                >
                  {selectedApplication.status}
                </span>
              </div>

              <button
                className="application-modal-close"
                onClick={() => setSelectedApplication(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="application-modal-body">

              <h5>Project Information</h5>
              <p>{selectedApplication.description}</p>

              <div className="application-detail-row">
                <span>University</span>
                <strong>{selectedApplication.university}</strong>
              </div>

              <div className="application-detail-row">
                <span>Project Owner</span>
                <strong>{selectedApplication.owner}</strong>
              </div>

              <div className="application-detail-row">
                <span>Application Date</span>
                <strong>{selectedApplication.appliedDate}</strong>
              </div>

              <h5>Required Skills</h5>

              <div className="application-skills">
                {selectedApplication.requiredSkills.map(
                  (skill, index) => (
                    <span key={index}>{skill}</span>
                  )
                )}
              </div>

              <h5>Your Motivation</h5>
              <p>{selectedApplication.motivation}</p>

              <div className="application-response-info">
                <i className="bi bi-info-circle"></i>

                {selectedApplication.status === 'Pending' &&
                  'Your application is waiting for the Project Owner to review it.'}

                {selectedApplication.status === 'Accepted' &&
                  'Congratulations! Your application has been accepted.'}

                {selectedApplication.status === 'Rejected' &&
                  'Your application was not accepted by the Project Owner.'}
              </div>

            </div>

            <div className="application-modal-footer">
              <button
                onClick={() => setSelectedApplication(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default MyApplications;
