import React, { useState, useEffect } from 'react';
import './ExploreProjects.css';

import { getAllOpenProjects } from '../../../api/projectApi';

function ExploreProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedUniversity, setSelectedUniversity] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // LOAD PROJECTS FROM DATABASE
  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getAllOpenProjects();

        if (!cancelled) {
          setProjects(data);
        }
      } catch (err) {
        console.error('Error loading projects:', err);

        if (!cancelled) {
          setError('Unable to load projects.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = [
    'All',
    ...new Set(projects.map(p => p.category).filter(Boolean))
  ];

  const universities = [
    'All',
    ...new Set(projects.map(p => p.university).filter(Boolean))
  ];

  // SEARCH AND FILTER
  const filteredProjects = projects.filter(project => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      (project.title || '').toLowerCase().includes(searchText) ||
      (project.description || '').toLowerCase().includes(searchText) ||
      (project.ownerName || '').toLowerCase().includes(searchText) ||
      (project.requiredSkills || []).some(skill =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesCategory =
      selectedCategory === 'All' ||
      project.category === selectedCategory;

    const matchesUniversity =
      selectedUniversity === 'All' ||
      project.university === selectedUniversity;

    return matchesSearch && matchesCategory && matchesUniversity;
  });

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedUniversity('All');
  };

  return (
    <div className="explore-page">

      <div className="explore-header">
        <div>
          <h2>Explore Projects</h2>
          <p>
            Discover projects and collaborate with students
            from different universities.
          </p>
        </div>

        <div className="explore-total">
          <i className="bi bi-lightbulb"></i>
          <div>
            <h3>{projects.length}</h3>
            <span>Available Projects</span>
          </div>
        </div>
      </div>

      <div className="explore-filters">
        <div className="explore-search">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Search projects, skills or project owner..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group university-filter">
            <label>University</label>
            <select
              value={selectedUniversity}
              onChange={e => setSelectedUniversity(e.target.value)}
            >
              {universities.map(university => (
                <option key={university} value={university}>
                  {university === 'All'
                    ? 'All Universities'
                    : university}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="explore-categories">
        {categories.map(category => (
          <button
            type="button"
            key={category}
            className={
              selectedCategory === category ? 'category-active' : ''
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'All' ? 'All Projects' : category}
          </button>
        ))}
      </div>

      <div className="explore-results-header">
        <div>
          <h3>Discover Projects</h3>
          <p>Showing {filteredProjects.length} project(s)</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center p-4">
          <div className="spinner-border"></div>
          <p>Loading projects...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : filteredProjects.length > 0 ? (
        <div className="explore-projects-grid">
          {filteredProjects.map(project => (
            <div className="explore-project-card" key={project.id}>

              <div className="project-card-top">
                <span className="project-category">
                  {project.category}
                </span>
                <span className="project-status open">
                  {project.status}
                </span>
              </div>

              <div className="project-card-icon">
                <i className="bi bi-lightbulb"></i>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-university">
                <i className="bi bi-mortarboard"></i>
                <span>{project.university || 'University not available'}</span>
              </div>

              <div className="project-owner">
                <i className="bi bi-person-circle"></i>
                <span>Project Owner: {project.ownerName}</span>
              </div>

              <div className="project-skills">
                <strong>Required Skills</strong>
                <div className="project-skill-list">
                  {(project.requiredSkills || []).map((skill, i) => (
                    <span key={i}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="project-team-info">
                <span>
                  <i className="bi bi-people"></i>
                  {' '}{project.currentMembers}/{project.teamSize} Members
                </span>
                <span>
                  {Math.max(0, project.teamSize - project.currentMembers)}
                  {' '}slots left
                </span>
              </div>

              <button
                type="button"
                className="view-project-btn"
                onClick={() => setSelectedProject(project)}
              >
                View Details
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-projects">
          <i className="bi bi-search"></i>
          <h3>No Projects Found</h3>
          <p>No open projects match your search.</p>
          <button type="button" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-details-modal"
            role="dialog"
            aria-modal="true"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-project-modal"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <span className="project-category">
              {selectedProject.category}
            </span>

            <h2>{selectedProject.title}</h2>

            <div className="modal-project-university">
              <i className="bi bi-mortarboard"></i>
              {' '}{selectedProject.university}
            </div>

            <div className="modal-project-section">
              <h4>Project Description</h4>
              <p>{selectedProject.description}</p>
            </div>

            <div className="modal-project-section">
              <h4>How It Works</h4>
              <p>{selectedProject.howItWorks}</p>
            </div>

            <div className="modal-project-section">
              <h4>Project Owner</h4>
              <p>{selectedProject.ownerName}</p>
            </div>

            <div className="modal-project-section">
              <h4>Required Skills</h4>
              <div className="project-skill-list">
                {(selectedProject.requiredSkills || []).map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="modal-project-section">
              <h4>Team Information</h4>
              <p>Current Members: {selectedProject.currentMembers}</p>
              <p>Maximum Team Size: {selectedProject.teamSize}</p>
              <p>
                Available Slots:{' '}
                {Math.max(
                  0,
                  selectedProject.teamSize - selectedProject.currentMembers
                )}
              </p>
            </div>

            <div className="modal-project-actions">
              <button
                type="button"
                className="cancel-project-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="apply-project-btn"
                disabled
              >
                Apply to Join
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExploreProjects;