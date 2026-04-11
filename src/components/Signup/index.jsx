import "./index.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "",
  });

  const navigate = useNavigate();

  const updateDetail = (e) => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [e.target.id]: e.target.value,
    }));
  };

  const onClickSignup = (e) => {
    e.preventDefault();
    const { name, phone, email, password, isAgency } = userDetails;
    if (
      name === "" ||
      phone === "" ||
      email === "" ||
      password === "" ||
      isAgency === ""
    ) {
      alert("Please fill in all required fields");
    } else {
      navigate("/profile");
    }
  };

  return (
    <div className="signupPageContainer">
      <div className="signupPageContent">
        <h1 className="signupPageHeading">Create your PopX Account</h1>
        <form className="signupForm">
          <div className="signupFormInputContainer">
            <label htmlFor="name" className="signupFormLabel">
              Full Name*
            </label>
            <input
              type="text"
              id="name"
              className="signupFormInput"
              placeholder="Enter full name"
              value={userDetails.name}
              onChange={updateDetail}
            />
          </div>
          <div className="signupFormInputContainer">
            <label htmlFor="phone" className="signupFormLabel">
              Phone Number*
            </label>
            <input
              type="phone"
              id="phone"
              className="signupFormInput"
              placeholder="Enter phone number"
              value={userDetails.phone}
              onChange={updateDetail}
            />
          </div>
          <div className="signupFormInputContainer">
            <label htmlFor="email" className="signupFormLabel">
              Email Address*
            </label>
            <input
              type="email"
              id="email"
              className="signupFormInput"
              placeholder="Enter email address"
              value={userDetails.email}
              onChange={updateDetail}
            />
          </div>
          <div className="signupFormInputContainer">
            <label htmlFor="password" className="signupFormLabel">
              Password*
            </label>
            <input
              type="password"
              id="password"
              className="signupFormInput"
              placeholder="Enter password"
              value={userDetails.password}
              onChange={updateDetail}
            />
          </div>
          <div className="signupFormInputContainer">
            <label htmlFor="companyName" className="signupFormLabel">
              Company Name
            </label>
            <input
              type="text"
              id="companyName"
              className="signupFormInput"
              placeholder="Enter company name"
              value={userDetails.companyName}
              onChange={updateDetail}
            />
          </div>
          <div className="signupFormInputContainer">
            <label htmlFor="isAgency" className="signupFormRadioLabel">
              Are you an agency?*
            </label>
            <div className="signupFormRadioInputsContainer">
              <div className="signupFormRadioInputContainer">
                <input
                  type="radio"
                  id="isAgency"
                  name="isAgency"
                  value={true}
                  onChange={updateDetail}
                  className="signupFormRadioInput"
                  checked
                />
                <label htmlFor="isAgency">Yes</label>
              </div>
              <div className="signupFormRadioInputContainer">
                <input
                  type="radio"
                  id="isAgency"
                  name="isAgency"
                  value={false}
                  onChange={updateDetail}
                  className="signupFormRadioInput"
                />
                <label htmlFor="isAgency">No</label>
              </div>
            </div>
          </div>
          <div className="signupFormButtonContainer">
            <button
              type="submit"
              className="signupFormButton"
              onClick={onClickSignup}
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
