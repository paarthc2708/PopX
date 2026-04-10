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
    isAgency: true,
  });

  const updateDetail = (e) => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [e.target.id]: e.target.value,
    }));
    console.log(userDetails);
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
        </form>
      </div>
    </div>
  );
};

export default Signup;
