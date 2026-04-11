import "./index.css";

const Profile = () => {
  return (
    <div className="profileContainer">
      <div className="profileTopSection">
        <p className="profileTopSectionText">Account Settings</p>
      </div>
      <div className="profileCard">
        <div className="profileCardContent">
          <img
            src="https://femalecricket.com/wp-content/uploads/2025/09/Smriti-Mandhana-India-Womens-ODI-World-Cup-2025-Female-Cricket-600x600.jpg"
            alt="Profile"
            className="profileImage"
          />
          <div className="profileInfo">
            <h2 className="profileName">Marry Doe</h2>
            <p className="profileEmail">Marry@gmail.com</p>
          </div>
        </div>
        <p className="profileCardDescription">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat,
          Sed Diam
        </p>
      </div>
    </div>
  );
};

export default Profile;
