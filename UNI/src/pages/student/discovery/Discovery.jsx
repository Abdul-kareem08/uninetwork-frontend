
import React, { useState } from 'react';
import './Discovery.css';

import { useAuth } from '../../auth/AuthContext';

import {
  createProject,
  getProjectMatches,
  sendTeamInvitations
} from '../../../api/discoveryApi';

function Discovery() {

  const { user, loading: authLoading } = useAuth();

  const userId = user?.userId;

  const [project, setProject] = useState({
    title: '',
    category: '',
    description: '',
    howItWorks: '',
    requiredSkills: [],
    teamSize: '3'
  });

  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);
  const [sendingInvitations, setSendingInvitations] = useState(false);

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [teams, setTeams] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState('');

  // HANDLE PROJECT FORM INPUTS
  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value
    });
  };

  // ADD REQUIRED SKILL
  const addSkill = () => {

    const skill = newSkill.trim();

    if (!skill) return;

    const exists = project.requiredSkills.some(
      item => item.toLowerCase() === skill.toLowerCase()
    );

    if (exists) {
      setError('This skill has already been added.');
      return;
    }

    setProject({
      ...project,
      requiredSkills: [...project.requiredSkills, skill]
    });

    setNewSkill('');
    setError('');
  };

  // REMOVE REQUIRED SKILL
  const removeSkill = (skillToRemove) => {

    setProject({
      ...project,
      requiredSkills: project.requiredSkills.filter(
        skill => skill !== skillToRemove
      )
    });
  };

  // CREATE PROJECT AND FIND MATCHING TEAMS
  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage('');
    setError('');
    setTeams(null);
    setSelectedTeam('');

    if (!userId) {
      setError('Please login first.');
      return;
    }

    if (project.requiredSkills.length === 0) {
      setError('Please add at least one required skill.');
      return;
    }

    let projectCreated = false;

    try {

      setLoading(true);

      const projectData = {
        title: project.title,
        category: project.category,
        description: project.description,
        howItWorks: project.howItWorks,
        requiredSkills: project.requiredSkills,
        teamSize: Number(project.teamSize)
      };

      // CREATE PROJECT
      const response = await createProject(
        userId,
        projectData
      );

      projectCreated = true;

      const projectId = response.data.id;

      if (!projectId) {
        throw new Error('Project ID not returned.');
      }

      // GET MATCHING TEAMS
      const matchingResult = await getProjectMatches(projectId);

      setTeams({
        ...matchingResult,
        category: project.category,
        requiredSkills: [...project.requiredSkills]
      });

      setMessage(
        'Project created successfully! Matching completed.'
      );

      // RESET PROJECT FORM
      setProject({
        title: '',
        category: '',
        description: '',
        howItWorks: '',
        requiredSkills: [],
        teamSize: '3'
      });

      setNewSkill('');

    } catch (err) {

      console.error(err);

      if (projectCreated) {
        setError(
          'Project saved, but matching could not be loaded.'
        );
      } else if (err.response?.status === 401) {
        setError(
          '401 Unauthorized: Authentication required.'
        );
      } else {
        setError(
          err.response?.data ||
          err.message ||
          'Failed to create project. Please try again.'
        );
      }

    } finally {

      setLoading(false);

    }
  };

  // CHOOSE TEAM AND SEND INVITATIONS
  const chooseTeam = async (teamName) => {

    if (sendingInvitations || selectedTeam) return;

    setError('');
    setMessage('');

    const selectedMembers =
      teamName === 'Team A'
        ? teams.teamA
        : teams.teamB;

    if (!selectedMembers || selectedMembers.length === 0) {

      setError(
        'No students available in this team.'
      );

      return;
    }

    // Get selected students' IDs
    const studentIds = selectedMembers.map(
      student => student.userId
    );

    // Validate student IDs
    if (
      studentIds.some(
        id => id === null || id === undefined
      )
    ) {

      setError(
        'Some selected students have invalid IDs.'
      );

      return;
    }

    try {

      setSendingInvitations(true);

      // SEND INVITATIONS TO BACKEND
      const response = await sendTeamInvitations(
        teams.projectId,
        userId,
        studentIds
      );

      setSelectedTeam(teamName);

      setMessage(
        `${teamName} selected successfully! ${response.data}`
      );

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data ||
        'Failed to send team invitations. Please try again.'
      );

    } finally {

      setSendingInvitations(false);

    }
  };

  // DISPLAY MATCHING TEAM
  const renderTeam = (teamName, members) => {

    const requiredCount =
      Number(teams.teamSize) - 1;

    const remaining = Math.max(
      0,
      requiredCount - members.length
    );

    return (

      <div className="matching-team-card">

        <div className="matching-team-header">

          <div>

            <h3>{teamName}</h3>

            <p>
              {members.length} matching students
            </p>

            <p>
              {remaining} additional members needed
            </p>

          </div>

          <i className="bi bi-people-fill"></i>

        </div>

        {members.length > 0 ? (

          members.map(student => (

            <div
              className="matching-student"
              key={student.userId}
            >

              <div className="student-avatar">

                {student.name?.charAt(0) || 'S'}

              </div>

              <div className="matching-student-info">

                <h4>{student.name}</h4>

                <p>{student.programme}</p>

                <p>
                  Match: {
                    teams.requiredSkills.length
                      ? Math.round(
                          student.score /
                          teams.requiredSkills.length * 100
                        )
                      : 0
                  }%
                </p>

                <div className="matching-skills">

                  {(student.skills || []).map(skill => (

                    <span
                      key={skill}
                      className={
                        (student.matchedSkills || []).some(
                          matched =>
                            matched.toLowerCase() ===
                            skill.toLowerCase()
                        )
                          ? 'matched-skill'
                          : ''
                      }
                    >

                      {skill}

                    </span>

                  ))}

                </div>

                <small>

                  Matched skills: {
                    (student.matchedSkills || []).join(', ')
                  }

                </small>

              </div>

            </div>

          ))

        ) : (

          <p className="no-matching-students">
            No matching students found for this team.
          </p>

        )}

        <button
          type="button"
          className="choose-team-btn"

          disabled={
            members.length === 0 ||
            selectedTeam !== '' ||
            sendingInvitations
          }

          onClick={() => chooseTeam(teamName)}
        >

          {sendingInvitations
            ? 'Sending Invitations...'
            : selectedTeam === teamName
              ? 'Selected'
              : 'Choose This Team'
          }

        </button>

      </div>

    );
  };

  // AUTHENTICATION LOADING
  if (authLoading) {

    return (

      <div className="discovery-page text-center p-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">
          Loading user information...
        </p>

      </div>

    );
  }

  // CHECK LOGIN
  if (!userId) {

    return (

      <div className="discovery-page">

        <div className="alert alert-danger">
          Please login first.
        </div>

      </div>

    );
  }

  return (

    <div className="discovery-page">

      {/* PAGE HEADER */}

      <div className="discovery-header">

        <div>

          <h2>Find Your Perfect Team</h2>

          <p>
            Share your project idea and discover students
            with the skills needed to make it successful.
          </p>

        </div>

      </div>

      {/* SUCCESS MESSAGE */}

      {message && (

        <div className="alert alert-success">

          {message}

        </div>

      )}

      {/* ERROR MESSAGE */}

      {error && (

        <div className="alert alert-danger">

          {error}

        </div>

      )}

      {/* PROJECT FORM */}

      <form
        className="discovery-form-card"
        onSubmit={handleSubmit}
      >

        <div className="discovery-form-header">

          <i className="bi bi-lightbulb discovery-icon"></i>

          <div>

            <h3>Project Information</h3>

            <p>
              Tell us about the project you want to build.
            </p>

          </div>

        </div>

        {/* PROJECT TITLE */}

        <div className="mb-3">

          <label className="discovery-label">
            Project Title
          </label>

          <input
            type="text"
            name="title"
            className="form-control"
            placeholder="Enter your project title"
            value={project.title}
            onChange={handleChange}
            required
          />

        </div>

        <div className="row">

          {/* CATEGORY */}

          <div className="col-md-6 mb-3">

            <label className="discovery-label">
              Project Category
            </label>

            <select
              name="category"
              className="form-select"
              value={project.category}
              onChange={handleChange}
              required
            >

              <option value="">
                Select category
              </option>

              <option>Technology</option>
              <option>Agriculture</option>
              <option>Healthcare</option>
              <option>Education</option>
              <option>Business</option>
              <option>Environment</option>
              <option>Research</option>
              <option>Other</option>

            </select>

          </div>

          {/* TEAM SIZE */}

          <div className="col-md-6 mb-3">

            <label className="discovery-label">
              Required Team Members
            </label>

            <select
              name="teamSize"
              className="form-select"
              value={project.teamSize}
              onChange={handleChange}
            >

              <option value="2">2 Members</option>
              <option value="3">3 Members</option>
              <option value="4">4 Members</option>
              <option value="5">5 Members</option>
              <option value="6">6 Members</option>

            </select>

          </div>

        </div>

        {/* DESCRIPTION */}

        <div className="mb-3">

          <label className="discovery-label">
            Project Description
          </label>

          <textarea
            name="description"
            className="form-control"
            rows="3"
            placeholder="Describe your project..."
            value={project.description}
            onChange={handleChange}
            required
          />

        </div>

        {/* HOW IT WORKS */}

        <div className="mb-3">

          <label className="discovery-label">
            How Do You Want Your Project to Work?
          </label>

          <textarea
            name="howItWorks"
            className="form-control"
            rows="4"
            placeholder="Explain how your project should work..."
            value={project.howItWorks}
            onChange={handleChange}
            required
          />

        </div>

        {/* REQUIRED SKILLS */}

        <div className="mb-4">

          <label className="discovery-label">
            Required Skills
          </label>

          <div className="skill-input-area">

            <input
              type="text"
              className="form-control"
              placeholder="Enter a skill e.g. Java, React"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}

              onKeyDown={(e) => {

                if (e.key === 'Enter') {

                  e.preventDefault();

                  addSkill();

                }

              }}

            />

            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={addSkill}
            >

              Add Skill

            </button>

          </div>

          <div className="required-skills-list">

            {project.requiredSkills.map(skill => (

              <span
                className="required-skill"
                key={skill}
              >

                {skill}

                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                >
                  ×
                </button>

              </span>

            ))}

          </div>

        </div>

        {/* CREATE PROJECT BUTTON */}

        <button
          type="submit"
          className="discovery-submit"
          disabled={loading}
        >

          {loading ? (

            'Creating Project and Matching...'

          ) : (

            <>

              <i className="bi bi-search"></i>

              {' '}Create Project & Find Teams

            </>

          )}

        </button>

      </form>

      {/* MATCHING RESULTS */}

      {teams && (

        <section className="matching-results">

          <div className="matching-results-heading">

            <h2>Matching Teams</h2>

            <p>
              Students are ranked according to their
              matching skills.
            </p>

          </div>

          {/* PROJECT SUMMARY */}

          <div className="matching-project-summary">

            <h4>{teams.projectTitle}</h4>

            <p>{teams.category}</p>

            <div className="matching-skills">

              {teams.requiredSkills.map(skill => (

                <span key={skill}>
                  {skill}
                </span>

              ))}

            </div>

          </div>

          {/* TEAM A AND TEAM B */}

          <div className="matching-teams-grid">

            {renderTeam(
              'Team A',
              teams.teamA || []
            )}

            {renderTeam(
              'Team B',
              teams.teamB || []
            )}

          </div>

          {/* SELECTED TEAM MESSAGE */}

          {selectedTeam && (

            <div className="team-selection-message">

              <i className="bi bi-check-circle-fill"></i>

              {' '}Invitations sent successfully to {selectedTeam}!

            </div>

          )}

        </section>

      )}

    </div>

  );

}

export default Discovery;
