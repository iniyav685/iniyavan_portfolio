import './App.css';

// Components
import {
  CustomCursor,
  Navbar,
  Hero,
  Education,
  Experience,
  Projects,
  Contact,
  Footer,
  Background,
  ProgressBar
} from './components';

// Data
import navigationData from './data/navigation.json';
import heroData from './data/hero.json';
import educationData from './data/education.json';
import experienceData from './data/experience.json';
import projectsData from './data/projects.json';
import contactData from './data/contact.json';

function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <ProgressBar />
      <Background />
      <Navbar menuItems={navigationData.menuItems} />

      <main>
        <Hero heroData={heroData} />
        <Education educationData={educationData} />
        <Experience experienceData={experienceData} />
        <Projects projectsData={projectsData} />
        <Contact contactData={contactData} />
        <Footer />
      </main>
    </div>
  );
}

export default App;
