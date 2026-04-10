import "./index.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="homePageContainer">
      <div className="homePageContent">
        <h1 className="homePageHeading">Welcome to PopX</h1>
        <p className="homePageDescription">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <Link to="/signup" className="homePageLink">
          <button className="homePageButton registerButton">
            Create an Account
          </button>
        </Link>
        <Link to="/login" className="homePageLink">
          <button className="homePageButton loginButton">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
