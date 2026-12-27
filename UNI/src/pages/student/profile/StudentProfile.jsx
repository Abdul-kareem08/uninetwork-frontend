
import React, { useEffect, useRef, useState } from 'react';
import './Profile.css';

import { useAuth } from '../../auth/AuthContext';

import {
  getStudentProfile,
  updateStudentProfile
} from '../../../api/studentApi';

function StudentProfile() {

  const { user, loading: authLoading } = useAuth();

  const userId = user?.userId;

  const requestIdRef = useRef(0);

  const emptyProfile = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    university: '',
    registrationNumber: '',
    programme: '',
    yearOfStudy: '',
    bio: '',
    experience: ''
  };

  const [profile, setProfile] = useState(emptyProfile);

  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [newSkill, setNewSkill] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const interestOptions = [
    'Technology',
    'Research',
    'Innovation',
    'Entrepreneurship',
    'Business',
    'Agriculture',
    'Healthcare',
    'Education'
  ];

  // APPLY PROFILE DATA
  const applyProfileData = (data, currentUser) => {

    setProfile({
      firstName: data.firstName || currentUser?.firstName || '',
      lastName: data.lastName || currentUser?.lastName || '',
      email: data.email || currentUser?.email || '',
      phone: data.phone || '',
      university: data.university || currentUser?.university || '',
      registrationNumber:
        data.registrationNumber ||
        currentUser?.registrationNumber || '',
      programme: data.programme || '',
      yearOfStudy: data.yearOfStudy || '',
      bio: data.bio || '',
      experience: data.experience || ''
    });

    setSkills(Array.isArray(data.skills) ? data.skills : []);
    setInterests(Array.isArray(data.interests) ? data.interests : []);
  };

  // LOAD PROFILE FROM DATABASE
  const loadProfile = async (
    currentUserId = userId,
    currentUser = user
  ) => {

    if (!currentUserId) return;

    const requestId = ++requestIdRef.current;

    try {

      setLoading(true);
      setMessage('');

      const data = await getStudentProfile(currentUserId);

      // Ignore outdated requests
      if (requestId !== requestIdRef.current) return;

      applyProfileData(data, currentUser);

    } catch (error) {

      if (requestId !== requestIdRef.current) return;

      console.error('Profile loading error:', error);

      setMessage(
        'Failed to load profile. Please try again.'
      );

      setMessageType('danger');

    } finally {

      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  // LOAD PROFILE WHEN ACCOUNT CHANGES
  useEffect(() => {

    if (authLoading) return;

    // Clear previous account information
    setProfile(emptyProfile);
    setSkills([]);
    setInterests([]);
    setNewSkill('');
    setIsEditing(false);
    setMessage('');

    if (userId) {
      loadProfile(userId, user);
    } else {
      setLoading(false);
      setMessage('Please login to view your profile.');
      setMessageType('danger');
    }

    return () => {
      requestIdRef.current++;
    };

  }, [userId, authLoading]);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {

    const { name, value } = e.target;

    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ADD SKILL
  const addSkill = () => {

    const skill = newSkill.trim();

    if (!skill) return;

    const exists = skills.some(
      item => item.toLowerCase() === skill.toLowerCase()
    );

    if (exists) {
      setMessage('This skill already exists!');
      setMessageType('warning');
      return;
    }

    setSkills(prev => [...prev, skill]);

    setNewSkill('');
    setMessage('');
  };

  // REMOVE SKILL
  const removeSkill = (skillToRemove) => {

    setSkills(prev =>
      prev.filter(skill => skill !== skillToRemove)
    );
  };

  // ADD OR REMOVE INTEREST
  const toggleInterest = (interest) => {

    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(item => item !== interest)
        : [...prev, interest]
    );
  };

  // SAVE PROFILE TO DATABASE
  const handleSave = async (e) => {

    e.preventDefault();

    if (!userId) return;

    try {

      setSaving(true);
      setMessage('');

      const profileData = {

        firstName: profile.firstName.trim(),
        lastName: profile.lastName.trim(),
        phone: profile.phone.trim(),

        // Programme, university, email and registration
        // number are intentionally excluded.

        yearOfStudy: profile.yearOfStudy,
        bio: profile.bio,
        experience: profile.experience,

        skills: skills,
        interests: interests
      };

      const data = await updateStudentProfile(
        userId,
        profileData
      );

      applyProfileData(data, user);

      setIsEditing(false);
      setNewSkill('');

      setMessage('Profile updated successfully!');
      setMessageType('success');

    } catch (error) {

      console.error('Profile update error:', error);

      setMessage(
        error.response?.data?.message ||
        'Failed to update profile. Please try again.'
      );

      setMessageType('danger');

    } finally {

      setSaving(false);
    }
  };

  // CANCEL EDITING
  const handleCancel = () => {

    setIsEditing(false);
    setNewSkill('');
    setMessage('');

    loadProfile(userId, user);
  };

  // AUTHENTICATION LOADING
  if (authLoading || loading) {

    return (
      <div className="student-profile text-center p-5">

        <div className="spinner-border text-primary"></div>

        <p className="mt-3">Loading profile...</p>

      </div>
    );
  }

  if (!userId) {

    return (
      <div className="student-profile p-4">

        <div className="alert alert-danger">
          Please login to view your profile.
        </div>

      </div>
    );
  }

  return (

    <div className="student-profile">

      {/* PROFILE HEADER */}
      <div className="profile-header">

        <div className="profile-avatar">
          {profile.firstName.charAt(0)}
          {profile.lastName.charAt(0)}
        </div>

        <div className="profile-header-info">

          <h3>
            {profile.firstName} {profile.lastName}
          </h3>

          <p>{profile.programme}</p>

          <span>
            <i className="bi bi-mortarboard me-2"></i>
            {profile.university}
          </span>

        </div>

        {!isEditing && (

          <button
            type="button"
            className="btn btn-primary ms-auto"
            onClick={() => {
              setMessage('');
              setIsEditing(true);
            }}
          >
            <i className="bi bi-pencil-square me-2"></i>
            Edit Profile
          </button>

        )}

      </div>

      {/* MESSAGE */}
      {message && (

        <div className={`alert alert-${messageType} mt-3`}>
          {message}
        </div>

      )}

      <form onSubmit={handleSave}>

        {/* PERSONAL INFORMATION */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>Personal Information</h5>
              <p>Manage your personal details.</p>
            </div>

            <i className="bi bi-person-circle"></i>

          </div>

          <div className="row g-3">

            <div className="col-md-6">

              <label>First Name</label>

              <input
                type="text"
                name="firstName"
                className="form-control"
                value={profile.firstName}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />

            </div>

            <div className="col-md-6">

              <label>Last Name</label>

              <input
                type="text"
                name="lastName"
                className="form-control"
                value={profile.lastName}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />

            </div>

            <div className="col-md-6">

              <label>Email Address</label>

              <input
                type="email"
                className="form-control"
                value={profile.email}
                disabled
              />

            </div>

            <div className="col-md-6">

              <label>Phone Number</label>

              <input
                type="text"
                name="phone"
                className="form-control"
                placeholder="Enter phone number"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>

          </div>

        </div>

        {/* ACADEMIC INFORMATION */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>Academic Information</h5>
              <p>Your university and education details.</p>
            </div>

            <i className="bi bi-mortarboard"></i>

          </div>

          <div className="row g-3">

            <div className="col-md-6">

              <label>University</label>

              <input
                type="text"
                className="form-control"
                value={profile.university}
                disabled
              />

            </div>

            <div className="col-md-6">

              <label>Registration Number</label>

              <input
                type="text"
                className="form-control"
                value={profile.registrationNumber}
                disabled
              />

            </div>

            <div className="col-md-6">

              <label>Programme</label>

              <input
                type="text"
                className="form-control"
                value={profile.programme}
                disabled
              />

            </div>

            <div className="col-md-6">

              <label>Year of Study</label>

              <select
                name="yearOfStudy"
                className="form-select"
                value={profile.yearOfStudy}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Select year</option>
                <option>First Year</option>
                <option>Second Year</option>
                <option>Third Year</option>
                <option>Fourth Year</option>
                <option>Fifth Year</option>
              </select>

            </div>

          </div>

        </div>

        {/* BIO */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>About Me</h5>
              <p>Tell other students about yourself.</p>
            </div>

            <i className="bi bi-person-lines-fill"></i>

          </div>

          <textarea
            name="bio"
            className="form-control"
            rows="3"
            placeholder="Write something about yourself..."
            value={profile.bio}
            onChange={handleChange}
            disabled={!isEditing}
          />

        </div>

        {/* SKILLS */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>My Skills</h5>
              <p>Add skills that describe what you can do.</p>
            </div>

            <i className="bi bi-tools"></i>

          </div>

          <div className="skills-container">

            {skills.map((skill, index) => (

              <span className="skill-tag" key={index}>

                {skill}

                {isEditing && (

                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    title="Remove skill"
                  >
                    <i className="bi bi-x"></i>
                  </button>

                )}

              </span>

            ))}

            {skills.length === 0 && (
              <p className="text-muted">
                No skills added yet.
              </p>
            )}

          </div>

          {isEditing && (

            <div className="add-skill-area">

              <input
                type="text"
                className="form-control"
                placeholder="Enter a new skill..."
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
                className="btn btn-primary"
                onClick={addSkill}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add Skill
              </button>

            </div>

          )}

        </div>

        {/* INTERESTS */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>My Interests</h5>
              <p>Select areas you are interested in.</p>
            </div>

            <i className="bi bi-lightbulb"></i>

          </div>

          <div className="interests-container">

            {interestOptions.map((interest) => (

              <button
                type="button"
                key={interest}
                className={`interest-tag ${
                  interests.includes(interest) ? 'selected' : ''
                }`}
                onClick={() => toggleInterest(interest)}
                disabled={!isEditing}
              >

                {interests.includes(interest) && (
                  <i className="bi bi-check2 me-1"></i>
                )}

                {interest}

              </button>

            ))}

          </div>

        </div>

        {/* EXPERIENCE */}
        <div className="profile-section">

          <div className="profile-section-title">

            <div>
              <h5>Experience & Portfolio</h5>
              <p>Tell other students about your experience.</p>
            </div>

            <i className="bi bi-briefcase"></i>

          </div>

          <textarea
            name="experience"
            className="form-control"
            rows="5"
            placeholder="Describe your experience, previous projects and achievements..."
            value={profile.experience}
            onChange={handleChange}
            disabled={!isEditing}
          />

        </div>

        {/* SAVE AND CANCEL */}
        {isEditing && (

          <div className="profile-save">

            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >

              {saving ? (

                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Saving...
                </>

              ) : (

                <>
                  <i className="bi bi-check-circle me-2"></i>
                  Save Profile
                </>

              )}

            </button>

            <button
              type="button"
              className="btn btn-outline-secondary ms-2"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </button>

          </div>

        )}

      </form>

    </div>
  );
}

export default StudentProfile;
