import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../Services/api';

function LoginPage({ setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

    


    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');


        try {
            const res = await authService.login({
                username,
                password,
            });

            if (res.status === 200) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                setIsLoggedIn(true);
                navigate('/books');
            } else {
                setError('Invalid username or password');
            }
        } catch (err) {
            console.log('Login Error:', err);
            setError('Server error or invalid credentials');
        } finally {
            setLoading(false);
        }
    };


       
    return (

        <div className="login-container">
        <div className="login-page">
            <h2> Login to Library</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label > Username:</label>
                    <br />
              
                <input
                    type="text"
                    
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                  </div>
                  <br />
                  <div><label>Password</label>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                </div>
                <br />

                {error && <p style={{color:'red'}}> {error}</p>}
                <button type="submit" disabled={loading}>{loading? 'Logging in...':'Login'}</button>
            </form>
            <div className="signup-link">
                <span>Don't have an account?</span>
                <button type="button" onClick={() => navigate('/signup')}>
                    Sign up
                </button>
            </div>
        </div>
        </div>
    );
}

export default LoginPage;