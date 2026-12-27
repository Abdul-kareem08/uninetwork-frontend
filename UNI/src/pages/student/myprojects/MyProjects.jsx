
import React, { useState } from 'react';
import './MyProjects.css';

const initialProjects = [
  {
    id: 1,
    title: 'Smart Agriculture System',
    category: 'Agriculture',
    description:
      'A digital platform designed to help farmers improve agricultural productivity through technology.',
    objectives: [
      'Help farmers monitor crop conditions.',
      'Improve access to agricultural information.',
      'Reduce crop losses.'
    ],
    howItWorks:
      'Farmers will register their farms, monitor crop information and receive recommendations through a digital platform.',
    university: 'SUZA',
    owner: 'Selemani John Kanga',
    requiredSkills: ['React', 'Java', 'Database', 'UI Design'],
    teamSize: 5,
    members: [
      {
        id: 1,
        name: 'Selemani John Kanga',
        university: 'SUZA',
        programme: 'Information Technology and Accounting',
        skills: ['React', 'Database'],
        role: 'Project Owner'
      },
      {
        id: 2,
        name: 'Amina Hassan',
        university: 'UDSM',
        programme: 'Computer Science',
        skills: ['Java', 'Database'],
        role: 'Developer'
      }
    ],
    applications: [
      {
        id: 101,
        name: 'Peter James',
        university: 'UDOM',
        programme: 'Information Technology',
        registrationNumber: 'UDOM/2024/101',
        skills: ['React', 'Java', 'Database'],
        experience: 'Developed a student management system.',
        motivation:
          'I am interested in agricultural technology and would like to contribute my development skills.',
        status: 'Pending',
        appliedDate: '07 Dec 2026'
      },
      {
        id: 102,
        name: 'Mary Joseph',
        university: 'NM-AIST',
        programme: 'Software Engineering',
        registrationNumber: 'NM/2024/205',
        skills: ['UI Design', 'React', 'JavaScript'],
        experience: 'Designed several web application interfaces.',
        motivation:
          'I would like to contribute to the frontend development of this project.',
        status: 'Pending',
        appliedDate: '06 Dec 2026'
      },
      {
        id: 103,
        name: 'David Musa',
        university: 'UDSM',
        programme: 'Computer Science',
        registrationNumber: 'UDSM/2023/088',
        skills: ['Python', 'Networking'],
        experience: 'Basic networking and programming experience.',
        motivation:
          'I am interested in learning and participating in this project.',
        status: 'Rejected',
        appliedDate: '05 Dec 2026'
      }
    ],
    status: 'Open',
    createdDate: '01 Dec 2026'
  },
  {
    id: 2,
    title: 'Student Online Collaboration Platform',
    category: 'Education',
    description:
      'A platform that connects students from different universities to collaborate on academic projects.',
    objectives: [
      'Connect students across universities.',
      'Support project-based collaboration.',
      'Encourage knowledge sharing.'
    ],
    howItWorks:
      'Students create project ideas, discover other projects and form teams through applications and invitations.',
    university: 'SUZA',
    owner: 'Selemani John Kanga',
    requiredSkills: ['React', 'JavaScript', 'UI Design', 'Database'],
    teamSize: 4,
    members: [
      {
        id: 3,
        name: 'Selemani John Kanga',
        university: 'SUZA',
        programme: 'Information Technology and Accounting',
        skills: ['React', 'Database'],
        role: 'Project Owner'
      }
    ],
    applications: [
      {
        id: 104,
        name: 'Sarah Ali',
        university: 'Ardhi University',
        programme: 'Information Technology',
        registrationNumber: 'ARU/2024/091',
        skills: ['JavaScript', 'React', 'UI Design'],
        experience: 'Frontend development and responsive web design.',
        motivation:
          'I want to work with students from different universities and improve my development skills.',
        status: 'Pending',
        appliedDate: '07 Dec 2026'
      }
    ],
    status: 'Open',
    createdDate: '03 Dec 2026'
  },
  {
    id: 3,
    title: 'Hospital Management System',
    category: 'Healthcare',
    description:
      'A system that helps hospitals manage patients, appointments and medical records.',
    objectives: [
      'Improve patient record management.',
      'Reduce manual hospital processes.',
      'Improve hospital service delivery.'
    ],
    howItWorks:
      'Doctors, patients and administrators will use different dashboards to manage hospital activities.',
    university: 'SUZA',
    owner: 'Selemani John Kanga',
    requiredSkills: ['Kotlin', 'Android', 'Database'],
    teamSize: 4,
    members: [
      {
        id: 4,
        name: 'Selemani John Kanga',
        university: 'SUZA',
        programme: 'Information Technology and Accounting',
        skills: ['Database'],
        role: 'Project Owner'
      },
      {
        id: 5,
        name: 'John Michael',
        university: 'UDSM',
        programme: 'Computer Science',
        skills: ['Kotlin', 'Android'],
        role: 'Developer'
      },
      {
        id: 6,
        name: 'Fatma Said',
        university: 'Ardhi University',
        programme: 'Information Technology',
        skills: ['Database'],
        role: 'Database Developer'
      }
    ],
    applications: [],
    status: 'Open',
    createdDate: '25 Nov 2026'
  }
];

function MyProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [activeSection, setActiveSection] = useState('details');

  const totalApplications = projects.reduce(
    (total, project) =>
      total + project.applications.filter(
        application => application.status === 'Pending'
      ).length,
    0
  );

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter(project => project.status === activeTab);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveSection('details');
    setSelectedApplicant(null);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setSelectedApplicant(null);
  };

  const updateApplication = (projectId, applicationId, newStatus) => {
    const updatedProjects = projects.map(project => {
      if (project.id !== projectId) return project;

      const updatedApplications = project.applications.map(application =>
        application.id === applicationId
          ? { ...application, status: newStatus }
          : application
      );

      return {
        ...project,
        applications: updatedApplications
      };
    });

    setProjects(updatedProjects);

    const updatedProject = updatedProjects.find(
      project => project.id === projectId
    );

    setSelectedProject(updatedProject);

    setSelectedApplicant(
      updatedProject.applications.find(
        application => application.id === applicationId
      )
    );
  };

  const toggleProjectStatus = (projectId) => {
    const updatedProjects = projects.map(project =>
      project.id === projectId
        ? {
            ...project,
            status: project.status === 'Open' ? 'Closed' : 'Open'
          }
        : project
    );

    setProjects(updatedProjects);

    if (selectedProject?.id === projectId) {
      setSelectedProject(
        updatedProjects.find(project => project.id === projectId)
      );
    }
  };

  const getPendingCount = (project) =>
    project.applications.filter(
      application => application.status === 'Pending'
    ).length;

  const getAcceptedCount = (project) =>
    project.applications.filter(
      application => application.status === 'Accepted'
    ).length;

  return (
    <div className="my-projects-page">

      {/* Header */}
      <div className="my-projects-header">
        <div>
          <h2>My Projects</h2>
          <p>
            Manage your projects, review applications and organize your teams.
          </p>
        </div>

        <div className="projects-summary">
          <div className="summary-icon">
            <i className="bi bi-folder-check"></i>
          </div>

          <div>
            <strong>{projects.length}</strong>
            <span>My Projects</span>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="my-projects-stats">

        <div className="project-stat-card">
          <div className="project-stat-icon blue">
            <i className="bi bi-folder2-open"></i>
          </div>
          <div>
            <strong>{projects.length}</strong>
            <span>Total Projects</span>
          </div>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon orange">
            <i className="bi bi-hourglass-split"></i>
          </div>
          <div>
            <strong>{totalApplications}</strong>
            <span>Pending Applications</span>
          </div>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon green">
            <i className="bi bi-people"></i>
          </div>
          <div>
            <strong>
              {projects.reduce(
                (total, project) => total + project.members.length,
                0
              )}
            </strong>
            <span>Team Members</span>
          </div>
        </div>

      </div>

      {/* Project Filters */}
      <div className="my-projects-toolbar">
        <h3>My Created Projects</h3>

        <div className="project-filter-tabs">
          {['All', 'Open', 'Closed'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              <span>
                {tab === 'All'
                  ? projects.length
                  : projects.filter(project => project.status === tab).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="my-projects-grid">

        {filteredProjects.length === 0 ? (
          <div className="my-projects-empty">
            <i className="bi bi-folder-x"></i>
            <h4>No projects found</h4>
            <p>Projects matching this status will appear here.</p>
          </div>
        ) : (
          filteredProjects.map(project => (
            <div className="my-project-card" key={project.id}>

              <div className="my-project-card-top">
                <div className="my-project-icon">
                  <i className="bi bi-folder2-open"></i>
                </div>

                <span
                  className={`my-project-status ${project.status.toLowerCase()}`}
                >
                  {project.status}
                </span>
              </div>

              <span className="my-project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="my-project-description">
                {project.description}
              </p>

              <div className="my-project-meta">
                <span>
                  <i className="bi bi-calendar3"></i>
                  {project.createdDate}
                </span>

                <span>
                  <i className="bi bi-people"></i>
                  {project.members.length}/{project.teamSize} Members
                </span>
              </div>

              <div className="my-project-skills">
                {project.requiredSkills.slice(0, 4).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="my-project-application-info">
                <div>
                  <strong>{getPendingCount(project)}</strong>
                  <span>Pending Applications</span>
                </div>

                <div>
                  <strong>{getAcceptedCount(project)}</strong>
                  <span>Accepted</span>
                </div>
              </div>

              <div className="my-project-actions">
                <button
                  className="manage-project-btn"
                  onClick={() => openProject(project)}
                >
                  Manage Project
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>

            </div>
          ))
        )}

      </div>

      {/* Manage Project Modal */}
      {selectedProject && (
        <div className="my-project-modal-overlay" onClick={closeProject}>

          <div
            className="my-project-modal"
            onClick={event => event.stopPropagation()}
          >

            <div className="my-project-modal-header">
              <div>
                <span>PROJECT MANAGEMENT</span>
                <h3>{selectedProject.title}</h3>
              </div>

              <button
                className="my-project-close"
                onClick={closeProject}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            {/* Modal Navigation */}
            <div className="my-project-modal-tabs">

              <button
                className={activeSection === 'details' ? 'active' : ''}
                onClick={() => setActiveSection('details')}
              >
                <i className="bi bi-info-circle"></i>
                Details
              </button>

              <button
                className={activeSection === 'applications' ? 'active' : ''}
                onClick={() => {
                  setActiveSection('applications');
                  setSelectedApplicant(null);
                }}
              >
                <i className="bi bi-person-plus"></i>
                Applications
                <span>{getPendingCount(selectedProject)}</span>
              </button>

              <button
                className={activeSection === 'team' ? 'active' : ''}
                onClick={() => {
                  setActiveSection('team');
                  setSelectedApplicant(null);
                }}
              >
                <i className="bi bi-people"></i>
                Team
              </button>

            </div>

            <div className="my-project-modal-body">

              {/* PROJECT DETAILS */}
              {activeSection === 'details' && (
                <div className="project-details-content">

                  <div className="project-details-heading">
                    <div>
                      <span>PROJECT CATEGORY</span>
                      <h4>{selectedProject.category}</h4>
                    </div>

                    <span
                      className={`my-project-status ${selectedProject.status.toLowerCase()}`}
                    >
                      {selectedProject.status}
                    </span>
                  </div>

                  <section>
                    <h4>About the Project</h4>
                    <p>{selectedProject.description}</p>
                  </section>

                  <section>
                    <h4>Project Objectives</h4>
                    <ul>
                      {selectedProject.objectives.map((objective, index) => (
                        <li key={index}>{objective}</li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4>How the Project Works</h4>
                    <p>{selectedProject.howItWorks}</p>
                  </section>

                  <section>
                    <h4>Required Skills</h4>
                    <div className="my-project-skills">
                      {selectedProject.requiredSkills.map(skill => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4>Team Capacity</h4>
                    <p>
                      {selectedProject.members.length} of{' '}
                      {selectedProject.teamSize} members have joined.
                    </p>
                  </section>

                  <button
                    className={`project-status-toggle ${
                      selectedProject.status === 'Open' ? 'close' : 'open'
                    }`}
                    onClick={() =>
                      toggleProjectStatus(selectedProject.id)
                    }
                  >
                    <i className="bi bi-power"></i>
                    {selectedProject.status === 'Open'
                      ? 'Close Project'
                      : 'Reopen Project'}
                  </button>

                </div>
              )}

              {/* APPLICATIONS */}
              {activeSection === 'applications' && (
                <div className="project-applications-content">

                  {selectedApplicant ? (
                    <div className="applicant-profile">

                      <button
                        className="back-to-applications"
                        onClick={() => setSelectedApplicant(null)}
                      >
                        <i className="bi bi-arrow-left"></i>
                        Back to Applications
                      </button>

                      <div className="applicant-profile-heading">
                        <div className="applicant-avatar">
                          {selectedApplicant.name.charAt(0)}
                        </div>

                        <div>
                          <h4>{selectedApplicant.name}</h4>
                          <p>{selectedApplicant.university}</p>
                        </div>

                        <span
                          className={`application-status ${selectedApplicant.status.toLowerCase()}`}
                        >
                          {selectedApplicant.status}
                        </span>
                      </div>

                      <section>
                        <h4>Academic Information</h4>
                        <p>
                          <strong>Programme:</strong>{' '}
                          {selectedApplicant.programme}
                        </p>
                        <p>
                          <strong>Registration Number:</strong>{' '}
                          {selectedApplicant.registrationNumber}
                        </p>
                        <p>
                          <strong>University:</strong>{' '}
                          {selectedApplicant.university}
                        </p>
                      </section>

                      <section>
                        <h4>Skills</h4>
                        <div className="my-project-skills">
                          {selectedApplicant.skills.map(skill => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h4>Previous Experience</h4>
                        <p>{selectedApplicant.experience}</p>
                      </section>

                      <section>
                        <h4>Why I Want to Join</h4>
                        <p>{selectedApplicant.motivation}</p>
                      </section>

                      {selectedApplicant.status === 'Pending' && (
                        <div className="applicant-decision-buttons">

                          <button
                            className="reject-applicant-btn"
                            onClick={() =>
                              updateApplication(
                                selectedProject.id,
                                selectedApplicant.id,
                                'Rejected'
                              )
                            }
                          >
                            <i className="bi bi-x-circle"></i>
                            Reject Applicant
                          </button>

                          <button
                            className="accept-applicant-btn"
                            onClick={() =>
                              updateApplication(
                                selectedProject.id,
                                selectedApplicant.id,
                                'Accepted'
                              )
                            }
                            disabled={
                              selectedProject.members.length >=
                              selectedProject.teamSize
                            }
                          >
                            <i className="bi bi-check-circle"></i>
                            Accept Applicant
                          </button>

                          {selectedProject.members.length >=
                            selectedProject.teamSize && (
                            <p className="team-full-message">
                              This project team is already full.
                            </p>
                          )}

                        </div>
                      )}

                    </div>
                  ) : (
                    <>
                      <div className="applications-heading">
                        <h4>Project Applications</h4>
                        <p>
                          Review students who have applied to join your project.
                        </p>
                      </div>

                      {selectedProject.applications.length === 0 ? (
                        <div className="project-no-applications">
                          <i className="bi bi-person-plus"></i>
                          <h4>No Applications Yet</h4>
                          <p>
                            Student applications will appear here.
                          </p>
                        </div>
                      ) : (
                        selectedProject.applications.map(application => (
                          <div
                            className="applicant-card"
                            key={application.id}
                          >

                            <div className="applicant-card-main">
                              <div className="applicant-avatar">
                                {application.name.charAt(0)}
                              </div>

                              <div className="applicant-card-info">
                                <h4>{application.name}</h4>
                                <p>{application.university}</p>
                                <span>{application.programme}</span>
                              </div>

                              <span
                                className={`application-status ${application.status.toLowerCase()}`}
                              >
                                {application.status}
                              </span>
                            </div>

                            <div className="applicant-card-skills">
                              {application.skills.map(skill => (
                                <span key={skill}>{skill}</span>
                              ))}
                            </div>

                            <div className="applicant-card-footer">
                              <span>
                                Applied: {application.appliedDate}
                              </span>

                              <button
                                onClick={() =>
                                  setSelectedApplicant(application)
                                }
                              >
                                View Applicant
                                <i className="bi bi-arrow-right"></i>
                              </button>
                            </div>

                          </div>
                        ))
                      )}
                    </>
                  )}

                </div>
              )}

              {/* TEAM */}
              {activeSection === 'team' && (
                <div className="project-team-content">

                  <div className="project-team-heading">
                    <div>
                      <h4>Project Team Members</h4>
                      <p>
                        Students currently working on this project.
                      </p>
                    </div>

                    <span>
                      {selectedProject.members.length}/
                      {selectedProject.teamSize}
                    </span>
                  </div>

                  <div className="project-team-list">
                    {selectedProject.members.map(member => (
                      <div className="project-team-member" key={member.id}>

                        <div className="applicant-avatar">
                          {member.name.charAt(0)}
                        </div>

                        <div className="project-team-member-info">
                          <h4>{member.name}</h4>
                          <p>{member.university}</p>
                          <span>{member.programme}</span>

                          <div className="my-project-skills">
                            {member.skills.map(skill => (
                              <span key={skill}>{skill}</span>
                            ))}
                          </div>
                        </div>

                        <span className="team-member-role">
                          {member.role}
                        </span>

                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default MyProjects;
