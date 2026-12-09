import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css'

const ResetPassword = () => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    // Mock current password for validation (In a real app, you would compare with the database or API)
    const currentPassword = 'oldpassword123';  // This should come from the database or a secure backend service

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        // Step 1: Check if old password is correct
        if (oldPassword !== currentPassword) {
            setError('Old password is incorrect');
            return;
        }

        // Step 2: Check if new passwords match
        if (newPassword !== confirmPassword) {
            setError('New passwords do not match');
            return;
        }

        // Step 3: Validate new password strength (for example, minimum 8 characters)
        if (newPassword.length < 8) {
            setError('New password must be at least 8 characters');
            return;
        }

        // Step 4: API call to update the password (mocked here)
        // Replace this with an actual API call to update the password in the backend
        setMessage('Your password has been successfully reset.');

        // Redirect to login page after a short delay
        setTimeout(() => {
            navigate('/login');
        }, 2000);
    };

    return (
        <div className="reset-password">
           
            <form onSubmit={handleSubmit}>
            <h2>Reset Password</h2>
                <div>
                    <label>Old Password:</label>
                    <input
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>New Password:</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Confirm New Password:</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>
                <button className='button12' type="submit">Reset Password</button>
            </form>

            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default ResetPassword;
