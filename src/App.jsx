import "./App.css";
import people from "./data/people";
import BusinessCard from "./components/BusinessCard";

function App() {
  return (
    <div className="appContainer">
      <header className="appHeader">
        <h1>📇 Digital Business Card Gallery</h1>
        <p>Browse our network of professionals</p>
        <h4>Total Cards: {people.length}</h4>
      </header>

      <main className="cardGallery">
        {people.map((person) => (
          <BusinessCard
            key={person.id}
            name={person.name}
            jobTitle={person.jobTitle}
            company={person.company}
            email={person.email}
            phone={person.phone}
            website={person.website}
            location={person.location}
            isAvailable={person.isAvailable}
            profileImage={person.profileImage}
            skills={person.skills}
            about={person.about}
          />
        ))}
      </main>

      <footer className="appFooter">
        <p>Built with React Functional Components and Props</p>
      </footer>
    </div>
  );
}

export default App;