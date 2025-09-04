import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Shop from './Shop';

export default function Login() {
    const { user, login, logout } = useAuth();
    const{theme,toggleTheme} = useTheme();
    const [name, setName] = useState('');

    const appStyle = {
        background: theme === "light"? "#fff":"#333",
        color:theme ==="light"?"#333":"#fff",
        minHeight:"100vh",
        padding:"10px"
    }

    if (user) {
        return (
            <div>
                <h2>Hi.. {user}!</h2>
                <button onClick={logout}>Logout</button>
                <button onClick={toggleTheme}>Toogle Theme</button>
                <Shop/>
            </div>
        );
    }

    return (
        <div style={appStyle}>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={() => login(name)}>Login</button>
             <button onClick={toggleTheme}>Toogle Theme</button>
        </div>
    );
}