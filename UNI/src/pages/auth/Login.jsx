
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { loginUser } from '../../api/authApi';
import { useAuth } from '../auth/AuthContext';

function Login() {

  const navigate = useNavigate();

  const { checkAuth } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      // STEP 1: LOGIN USER
      await loginUser({
        email: email.trim().toLowerCase(),
        password: password
      });

      // STEP 2: GET CURRENT USER FROM BACKEND
      const authenticatedUser = await checkAuth();

      if (!authenticatedUser) {
        throw new Error(
          'Unable to verify your account. Please login again.'
        );
      }

      // STEP 3: REDIRECT TO DASHBOARD
      navigate('/student/dashboard', {
        replace: true
      });

    } catch (err) {

      console.error('Login error:', err);

      if (err.response) {

        if (err.response.status === 401) {

          setError(
            'Invalid email or password. Please try again.'
          );

        } else if (err.response.status === 400) {

          setError(
            'Please check your login information.'
          );

        } else {

          setError(
            err.response.data?.message ||
            'Login failed. Please try again.'
          );
        }

      } else {

        setError(
          err.message ||
          'Unable to connect to server. Check your backend.'
        );
      }

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="container-fluid min-vh-100">

      <div className="row min-vh-100">

        {/* LEFT SECTION */}

        <div className="col-lg-6 d-none d-lg-flex bg-primary text-white
          flex-column justify-content-center align-items-center p-5">

          <h1 className="fw-bold display-4">
            UNI NETWORK
          </h1>

          <h3 className="mt-3 text-center">
            Connect. Collaborate. Innovate.
          </h3>

          <p className="text-center mt-3">
            Connecting students, mentors and researchers
            across universities to build innovative solutions.
          </p>

          <button
            type="button"
            className="btn btn-light mt-4 px-4"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>

        </div>

        {/* RIGHT SECTION */}

        <div className="col-lg-6 d-flex justify-content-center
          align-items-center p-4">

          <div className="w-100" style={{ maxWidth: '420px' }}>

            <h2 className="fw-bold mb-2">
              Welcome Back!
            </h2>

            <p className="text-muted mb-4">
              Login to your UNI NETWORK account
            </p>

            {/* ERROR MESSAGE */}

            {error && (

              <div className="alert alert-danger">
                {error}
              </div>

            )}

            <form onSubmit={handleLogin}>

              {/* EMAIL */}

              <div className="mb-3">

                <label className="form-label fw-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

              {/* PASSWORD */}

              <div className="mb-3">

                <label className="form-label fw-semibold">
                  Password
                </label>

                <div className="input-group">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              </div>

              {/* REMEMBER AND FORGOT */}

              <div className="d-flex justify-content-between mb-4">

                <div className="form-check">

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="remember"
                  />

                  <label
                    className="form-check-label"
                    htmlFor="remember"
                  >
                    Remember me
                  </label>

                </div>

                <button
                  type="button"
                  className="btn btn-link text-primary text-decoration-none p-0"
                  onClick={() =>
                    navigate('/forgot-password')
                  }
                >
                  Forgot Password?
                </button>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={loading}
              >

                {loading
                  ? 'Logging in...'
                  : 'Login'
                }

              </button>

            </form>

            {/* REGISTER */}

            <p className="text-center mt-4">

              Don't have an account?{' '}

              <button
                type="button"
                className="btn btn-link text-primary fw-semibold text-decoration-none p-0"
                onClick={() => navigate('/register')}
              >
                Create Account
              </button>

            </p>

            {/* BACK TO HOME */}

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

      </div>

    </div>
  );
}

export default Login;
