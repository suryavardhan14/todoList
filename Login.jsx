// import React, { useState } from 'react';
// import axios from 'axios';
// import { Link, useNavigate } from 'react-router-dom';
// import './Login.css';

// const Login = () => {
//   const [values, setValues] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChanges = (e) => {
//     setValues({ ...values, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:5000/auth/login", values);
//       console.log(response.data);

//       alert("Login successful!");
//       navigate("/Dashboard");
//     } catch (err) {
//       console.error(err);
//       alert("Login failed");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Email</label>
//             <input type="email" name="email" placeholder="Enter Email" onChange={handleChanges} />
//           </div>
//           <div>
//             <label>Password</label>
//             <input type="password" name="password" placeholder="Enter Password" onChange={handleChanges} />
//           </div>
//           <button type="submit">Login</button>
//         </form>
//         <p>Don't have an account? <Link to="/register">Register</Link></p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from 'react';
// import axios from 'axios';
// import { Link, useNavigate } from 'react-router-dom';
// import './Login.css';

// const Login = () => {
//   const [values, setValues] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChanges = (e) => {
//     setValues({ ...values, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:5000/auth/login", values);

//       localStorage.setItem("isLoggedIn", "true");
//       localStorage.setItem("user", JSON.stringify(response.data.user));

//       alert("Login successful!");
//       navigate("/todo");  
//     } catch (err) {
//       console.error(err);
//       alert("Login failed. Please check your email and password.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter Email"
//               value={values.email}
//               onChange={handleChanges}
//               required
//             />
//           </div>
//           <div>
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter Password"
//               value={values.password}
//               onChange={handleChanges}
//               required
//             />
//           </div>
//           <button type="submit">Login</button>
//         </form>
//         <p>
//           Don’t have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import axios from 'axios';
// import { Link, useNavigate } from 'react-router-dom';
// import './Login.css';

// const Login = ({ setIsLoggedIn }) => {
//   const [values, setValues] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChanges = (e) => {
//     setValues({ ...values, [e.target.name]: e.target.value });
//   };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await axios.post("http://localhost:5000/auth/login", values);

//     // Check if login was successful
//     if (response.data && response.data.user) {
//       // Update App state
//       setIsLoggedIn(true);

//       alert("Login successful!");
//       navigate("/todo"); // redirect to protected page
//     } else {
//       alert(response.data?.error || "Login failed. Please check your email and password.");
//     }
//   } catch (err) {
//     console.error("Login error:", err.response?.data || err.message);
//     alert(err.response?.data?.error || "Login failed. Please check your email and password.");
//   }
// };


//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter Email"
//               value={values.email}
//               onChange={handleChanges}
//               required
//             />
//           </div>
//           <div>
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter Password"
//               value={values.password}
//               onChange={handleChanges}
//               required
//             />
//           </div>
//           <button type="submit">Login</button>
//         </form>
//         <p>
//           Don’t have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// };
// export default Login;


import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setIsLoggedIn }) => {
  const [values, setValues] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input changes
  const handleChanges = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    console.log("it going");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!values.email.trim() || !values.password.trim()) {
      alert("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);

      // Send trimmed data to backend
      const payload = {
        email: values.email.trim(),
        password: values.password.trim(),
      };

      const response = await axios.post(
        "http://localhost:5000/auth/login",
        payload
      );

      // Check backend response
      if (response.data && response.data.user) {
        setIsLoggedIn(true); // Update App state
        alert("Login successful!");
        navigate("/todo"); // Redirect to protected route
      } else {
        alert(
          response.data?.error || "Login failed. Please check your credentials."
        );
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert(
        err.response?.data?.error || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={values.email}
              onChange={handleChanges}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={values.password}
              onChange={handleChanges}
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
