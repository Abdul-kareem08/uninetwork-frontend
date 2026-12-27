
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../api/authApi';
import './Register.css';

function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: '',
        universityId: '',
        registrationNumber: '',
        programme: '',
        password: '',
        confirmPassword: '',
        terms: false
    });

    // Universities currently registered in the database
    const universities = [
        {
            id: 1,
            name: 'State University of Zanzibar (SUZA)',
            active: true
        }
    ];

    const activeUniversities = universities.filter(
        university => university.active
    );

    // Handle form changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        setError('');
        setSuccess('');
    };

    // Handle registration
    const handleRegister = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        // Password validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        // Terms validation
        if (!formData.terms) {
            setError('Please accept the Terms and Conditions.');
            return;
        }

        // University validation
        if (!formData.universityId) {
            setError('Please select your university.');
            return;
        }

        // Role validation
        if (!formData.role) {
            setError('Please select your role.');
            return;
        }

        // Student validation
        if (
            formData.role === 'STUDENT' &&
            (
                !formData.registrationNumber.trim() ||
                !formData.programme.trim()
            )
        ) {
            setError(
                'Please enter your registration number and programme.'
            );
            return;
        }

        // Prepare registration data
        const userData = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            universityId: Number(formData.universityId),

            registrationNumber:
                formData.role === 'STUDENT'
                    ? formData.registrationNumber.trim()
                    : null,

            programme:
                formData.role === 'STUDENT'
                    ? formData.programme.trim()
                    : null,

            password: formData.password,
            role: formData.role
        };

        try {
            setLoading(true);

            // Connect to Spring Boot API
            const response = await registerUser(userData);

            setSuccess(
                response.message ||
                'Account created successfully! Please login.'
            );

            // Clear form
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                role: '',
                universityId: '',
                registrationNumber: '',
                programme: '',
                password: '',
                confirmPassword: '',
                terms: false
            });

            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            console.error('Registration error:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Registration failed. Please check your information and try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="container py-5">

                <div className="register-container mx-auto">

                    {/* HEADER */}
                    <div className="text-center mb-4">

                        <h2 className="register-logo">
                            UNI <span>NETWORK</span>
                        </h2>

                        <h3 className="fw-bold mt-3">
                            Create Your Account
                        </h3>

                        <p className="text-muted">
                            Join universities and collaborate through innovation.
                        </p>

                    </div>

                    {/* REGISTRATION FORM */}
                    <div className="card border-0 shadow-sm">

                        <div className="card-body p-4 p-md-5">

                            {/* ERROR MESSAGE */}
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}

                            {/* SUCCESS MESSAGE */}
                            {success && (
                                <div className="alert alert-success" role="alert">
                                    <i className="bi bi-check-circle-fill me-2"></i>
                                    {success}
                                    <div className="small mt-1">
                                        Redirecting to login...
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleRegister}>

                                {/* PERSONAL INFORMATION */}
                                <h5 className="section-title">
                                    Personal Information
                                </h5>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            name="firstName"
                                            className="form-control"
                                            placeholder="Enter first name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            name="lastName"
                                            className="form-control"
                                            placeholder="Enter last name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="example@email.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            autoComplete="email"
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control"
                                            placeholder="Enter phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <hr className="my-4" />

                                {/* ACCOUNT INFORMATION */}
                                <h5 className="section-title">
                                    Account Information
                                </h5>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Select Your Role
                                    </label>

                                    <select
                                        name="role"
                                        className="form-select"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Choose your role
                                        </option>

                                        <option value="STUDENT">
                                            Student
                                        </option>

                                        <option value="MENTOR">
                                            Mentor
                                        </option>

                                        <option value="RESEARCHER">
                                            Researcher
                                        </option>

                                    </select>

                                </div>

                                <hr className="my-4" />

                                {/* UNIVERSITY INFORMATION */}
                                <h5 className="section-title">
                                    University Information
                                </h5>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Select University
                                    </label>

                                    <select
                                        name="universityId"
                                        className="form-select"
                                        value={formData.universityId}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Choose your university
                                        </option>

                                        {activeUniversities.map(university => (
                                            <option
                                                key={university.id}
                                                value={university.id}
                                            >
                                                {university.name}
                                            </option>
                                        ))}

                                    </select>

                                    <small className="text-muted">
                                        Select from the universities registered in UNI NETWORK.
                                    </small>

                                </div>

                                {/* STUDENT INFORMATION */}
                                {formData.role === 'STUDENT' && (

                                    <div className="student-information">

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Registration Number
                                            </label>

                                            <input
                                                type="text"
                                                name="registrationNumber"
                                                className="form-control"
                                                placeholder="Enter university registration number"
                                                value={formData.registrationNumber}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Course / Programme
                                            </label>

                                            <input
                                                type="text"
                                                name="programme"
                                                className="form-control"
                                                placeholder="Enter your course or programme"
                                                value={formData.programme}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                    </div>

                                )}

                                <hr className="my-4" />

                                {/* PASSWORD INFORMATION */}
                                <h5 className="section-title">
                                    Security Information
                                </h5>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <div className="input-group">

                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            className="form-control"
                                            placeholder="Create password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                            minLength="8"
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                        >
                                            {showPassword ? 'Hide' : 'Show'}
                                        </button>

                                    </div>

                                    <small className="text-muted">
                                        Password must contain at least 8 characters.
                                    </small>

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Confirm Password
                                    </label>

                                    <div className="input-group">

                                        <input
                                            type={
                                                showConfirmPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            name="confirmPassword"
                                            className="form-control"
                                            placeholder="Confirm your password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                        >
                                            {showConfirmPassword ? 'Hide' : 'Show'}
                                        </button>

                                    </div>

                                </div>

                                {/* TERMS AND CONDITIONS */}
                                <div className="form-check mb-4">

                                    <input
                                        type="checkbox"
                                        name="terms"
                                        id="terms"
                                        className="form-check-input"
                                        checked={formData.terms}
                                        onChange={handleChange}
                                    />

                                    <label
                                        htmlFor="terms"
                                        className="form-check-label"
                                    >
                                        I agree to the Terms and Conditions
                                    </label>

                                </div>

                                {/* SUBMIT BUTTON */}
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100 register-button"
                                    disabled={loading || !!success}
                                >
                                    {loading
                                        ? 'Creating Account...'
                                        : success
                                            ? 'Account Created'
                                            : 'Create Account'}
                                </button>

                            </form>

                            {/* LOGIN LINK */}
                            <div className="text-center mt-4">

                                <p className="text-muted mb-0">
                                    Already have an account?{' '}

                                    <button
                                        type="button"
                                        className="btn btn-link login-link text-decoration-none p-0"
                                        onClick={() => navigate('/login')}
                                    >
                                        Login
                                    </button>

                                </p>

                            </div>

                            {/* HOMEPAGE LINK */}
                            <div className="text-center mt-3">

                                <button
                                    type="button"
                                    className="btn btn-link text-muted text-decoration-none"
                                    onClick={() => navigate('/')}
                                >
                                    Back to Homepage
                                </button>

                            </div>

                        </div>
                    </div>

                    {/* COPYRIGHT */}
                    <p className="text-center text-muted mt-4 small">
                        © 2026 UNI NETWORK. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Register;
