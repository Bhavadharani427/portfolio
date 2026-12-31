import "./App.css";

function Header() {
  return (
    <header>
      <h2>Bhava's Portfolio</h2>

      <nav>
        <a href="#home">Home</a>
        <a href="#profile">Profile</a>
        <a href="#education">Education</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
      </nav>
    </header>
  );
}

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-text">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi there, I'm <span>Bhavadharani!</span>
        </h1>

        <h3>Data Science Student</h3>

        <p>
          Welcome to my personal portfolio webpage.
          I'm a Data Science student passionate about
          technologies, programming and learning new skills.
        </p>

        <p>
          I consider myself a dedicated, responsible and
          adaptable person who is always willing to learn
          new things.
        </p>

        <p>
          My goal is to improve my technical and professional
          skills and build a successful career in the IT field.
        </p>

        <a href="#profile" className="btn">Know More</a>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section className="section" id="profile">
      <h2>About Me</h2>

      <div className="profile-container">
        <img
          src="/profile.jpg"
          alt="Bhavadharani's profile"
          className="profile-image"
        />

        <div className="profile-information">
          <h3>I'm Bhavadharani J.</h3>

          <p>
            Hello! I'm Bhavadharani J., a college student
            currently pursuing my Bachelor's degree at
            Manonmaniam Sundaranar University, Tirunelveli.
          </p>

          <p>
            I am an enthusiastic learner interested in
            exploring new technologies and developing
            my technical skills.
          </p>

          <p>
            I believe continuous learning and practical
            experience are important for personal and
            professional growth.
          </p>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <h2>My Education</h2>

      <div className="card">
        <h3>Bachelor's Degree</h3>
        <p>Course: Data Science</p>
        <p>College: Manonmaniam Sundaranar University, Thirunelveli.</p>
        <p>Year: 2025 - 2028</p>
      </div>

      <div className="card">
        <h3>Medical Scribing</h3>
        <p>Institute: Transorze Solution, Kochi.</p>
        <p>Year: 2024 - 2025</p>
      </div>

      <div className="card">
        <h3>Higher Secondary Education</h3>
        <p>School: Punitha Arulappar Higher Secondary School, Avudayanoor.</p>
        <p>Year: 2022 - 2024</p>
      </div>
    </section>
  );
}


 
    
   
function Experience() {
  return (
    <section className="section" id="experience">
      <h2>My Experience</h2>

      <div className="experience-container">

        <div className="experience-card">
          <h3>Training Experience</h3>
          <ul>
            <li>Medical Scribing Course.</li>
            <li>Knowledge of medical terminology and human anatomy.</li>
            <li>Clinical Documentation.</li>
          </ul>
        </div>

        <div className="experience-card">
          <h3>Academic Activities</h3>
          <ul>
            <li>Seminar Presentation.</li>
            <li>Teamwork and group activities.</li>
            <li>Communication.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}




      

function Skills() {
  const technicalSkills = [
    "HTML",
    "CSS",
    "MS Excel",
    "Basic SQL"
  ];

  const personalSkills = [
    "Communication",
    "Teamwork",
    "Problem Solving"
  ];

  return (
    <section className="section" id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        <div className="card">
          <h3>Technical Skills</h3>

          <ul>
            {technicalSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Personal Skills</h3>

          <ul>
            {personalSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 Bhavadharani J. | My Portfolio</p>
    </footer>
  );
}


function App() {
  return (
    <>
      <Header />
      <Home />
      <Profile />
      <Education />
      <Experience />
      <Skills />
      <Footer />
    </>
  );
}
export default App;