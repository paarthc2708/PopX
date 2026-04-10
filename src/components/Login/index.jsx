import "./index.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const updateEmail = (e) => {
    setEmail(e.target.value);
  };

  const updatePassword = (e) => {
    setPassword(e.target.value);
  };

  const onClickLogin = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      alert("Please fill in all fields");
    } else {
      navigate("/profile");
    }
  };

  return (
    <div className="loginPageContainer">
      <div className="loginPageContent">
        <h1 className="loginPageHeading">Signin to your PopX Account</h1>
        <p className="loginPageDescription">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <form className="loginForm">
          <div className="loginFormInputContainer">
            <label htmlFor="email" className="loginFormLabel">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="loginFormInput"
              placeholder="Enter email address"
              value={email}
              onChange={updateEmail}
            />
          </div>
          <div className="loginFormInputContainer">
            <label htmlFor="password" className="loginFormLabel">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="loginFormInput"
              placeholder="Enter password"
              value={password}
              onChange={updatePassword}
            />
          </div>
          <button
            type="submit"
            className="loginFormButton"
            onClick={onClickLogin}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
