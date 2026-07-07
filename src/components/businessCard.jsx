import "./BusinessCard.css";

function BusinessCard({
  name,
  jobTitle,
  company,
  email,
  phone,
  website,
  location,
  isAvailable,
  profileImage,
  skills,
  about,
}) {
  return (
    <div className="businessCard">
      <div className="cardTop">
        <img src={profileImage} alt={name} className="profileImage" />

        <h2>{name}</h2>
        <h3>{jobTitle}</h3>
        <p className="companyName">{company}</p>
      </div>

      <div className="cardMiddle">
        <p className="aboutText">{about}</p>

        <div className="contactInfo">
          <p>
            <span>Email:</span> {email}
          </p>
          <p>
            <span>Phone:</span> {phone}
          </p>
          <p>
            <span>Website:</span> {website}
          </p>
          <p>
            <span>Location:</span> {location}
          </p>
        </div>
      </div>

      <div className="cardBottom">
        <div className="skillsContainer">
          {skills.map((skill, index) => (
            <span className="skillBadge" key={index}>
              {skill}
            </span>
          ))}
        </div>

        {isAvailable ? (
          <p className="availabilityStatus availableStatus">
            ✅ Available for Work
          </p>
        ) : (
          <p className="availabilityStatus unavailableStatus">
            ❌ Currently Unavailable
          </p>
        )}
      </div>
    </div>
  );
}

export default BusinessCard;