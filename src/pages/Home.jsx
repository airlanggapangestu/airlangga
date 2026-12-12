import PageTransition from '../components/PageTransition.jsx';
import Profile from '../components/Profile.jsx';
import About from '../components/About.jsx';
import Experience from '../components/Experience.jsx';
import Projects from '../components/Projects.jsx';
import Achievements from '../components/Achievements.jsx';

// One continuous page: sections share a white background and are divided by thin separators.
// No outer padding, so the profile banner starts at the top of the viewport.
export default function Home() {
  return (
    <PageTransition>
      <main className="mx-auto flex w-full max-w-5xl flex-col divide-y divide-line bg-white">
        <Profile />
        <About />
        <Experience />
        <Projects />
        <Achievements />
      </main>
    </PageTransition>
  );
}
