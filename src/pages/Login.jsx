import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = ({ onSuccess, onCancel }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login, register } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!username || !password) {
      setMessage('Please fill in all fields');
      return;
    }

    if (isLogin) {
      const result = login(username, password);
      if (!result.success) {
        setMessage(result.message);
      } else {
        if (onSuccess) onSuccess();
      }
    } else {
      const result = register(username, password);
      setMessage(result.message);
      if (result.success) {
        setTimeout(() => {
          setIsLogin(true);
          setUsername('');
          setPassword('');
          setMessage('');
        }, 1500);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>{isLogin ? 'Login' : 'Register'}</h1>
        <p className="login-subtitle">
          Curated handmade home decoration
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

          {message && (
            <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="login-toggle">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  setMessage('');
                }}
                className="link-button"
              >
                Register here
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(true);
                  setMessage('');
                }}
                className="link-button"
              >
                Login here
              </button>
            </p>
          )}
        </div>

        <div className="demo-credentials">
          <p>Demo Account:</p>
          <p>Username: demo | Password: demo123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
