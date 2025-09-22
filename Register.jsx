import React, { useState } from 'react'
import './Register.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Register = () => {
    const [values, setValues] = useState({
        username: '',
        email: '',
        password: ''
    })
    const navigate = useNavigate(); 

    const handleChanges = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:5000/auth/register', values)
            console.log(response)
            alert("Registration successful!");
            navigate('/login'); // Redirect to login page
        } catch (err) {
            console.log(err)
            alert("Registration failed!");
        }
    }

    return (
        <div className="register-container">
            <div className="register-box">
                <h2>Register</h2>
                <form className="register-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input type="text" placeholder="Enter Username" name="username" onChange={handleChanges} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" placeholder="Enter Email" name="email" onChange={handleChanges} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" placeholder="Enter Password" name="password" onChange={handleChanges} />
                    </div>
                    <button className="submit-btn">Submit</button>
                </form>

                <div className="login-redirect">
                    <p>Already have an account?</p>
                    <Link to='/login'>Login</Link>
                </div>
            </div>
        </div>
    )
}

export default Register