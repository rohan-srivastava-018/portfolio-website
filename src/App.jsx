import React, { useEffect, useState } from 'react';
import resume from './assets/Rohan_Resume.pdf';
import photo from './assets/photo.jpg';

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const L3HARRIS = 'https://www.l3harris.com/capabilities/space';
const CRA = 'https://cosmo.gatech.edu/';

const previous = [
  {
    years: '2023–2025',
    text: <>Computer vision and image registration at <Link href={L3HARRIS}>L3Harris</Link></>,
  },
  {
    years: '2022',
    text: <>Interned at <Link href={L3HARRIS}>L3Harris</Link>, on satellite propagation in cislunar space</>,
  },
  {
    years: '2021',
    text: <>Studied early black holes at the <Link href={CRA}>Georgia Tech Center for Relativistic Astrophysics</Link></>,
  },
];

const projects = [
  {
    name: 'Wildfire Classifier',
    text: 'A CNN that spots wildfire-affected land in satellite images.',
  },
  {
    name: 'Picklio',
    text: 'A pickleball paddle that tells forehands from backhands.',
  },
  {
    name: 'Dark Side of the Universe',
    text: 'Physics simulations.',
    links: [
      ['code', 'https://gitlab.com/phys3266/darksim'],
      ['videos', 'https://www.youtube.com/channel/UC55UoPo_8jY-iLoBns5QGPw'],
    ],
  },
  {
    name: 'Step Calculator',
    text: 'A small web app for counting steps.',
    links: [['code', 'https://github.com/RohanSrivastava018/step-calculator']],
  },
];

const Home = () => (
  <>
    <section>
      <h2>Currently</h2>
      <div className="entry">
        <span className="meta">2025–present</span>
        <p>
        Software engineer at{' '}
        <Link href="https://www.anduril.com/air-defense">Anduril Industries</Link>,
        on the Air Defense Autonomy team. I build robotics software and tracking &
        state-estimation algorithms
        </p>
      </div>
    </section>

    <section>
      <h2>Previously</h2>
      <ul className="previous">
        {previous.map((p) => (
          <li className="entry" key={p.years}>
            <span className="meta">{p.years}</span>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
      <p className="aside">
        I studied physics and computer science at Georgia Tech. Outside work I like
        basketball, music and travel.
      </p>
    </section>
  </>
);

const Projects = () => (
  <section>
    <h2>Projects</h2>
    <ul>
      {projects.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <p className="muted">
            {p.text}
            {p.links?.map(([label, href]) => (
              <React.Fragment key={label}> <Link href={href}>{label}</Link></React.Fragment>
            ))}
          </p>
        </li>
      ))}
    </ul>
  </section>
);

// Pages are chosen by the URL hash, so no router or server rewrite is needed.
const App = () => {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return (
    <main>
      <div className="side">
        <img className="photo" src={photo} alt="Rohan at a lookout in front of a rainbow" />
      </div>
      <div className="content">
      <header>
        <h1><a className="home" href="#/">Rohan Srivastava</a></h1>
        <nav>
          <a href="#/projects" aria-current={hash === '#/projects' ? 'page' : undefined}>Projects</a>
        <Link href={resume}>Resume</Link>
        <Link href="https://github.com/rohan-srivastava-018">GitHub</Link>
        <Link href="https://www.linkedin.com/in/rohan018/">LinkedIn</Link>
        <a href="mailto:rohan.srivastava018@gmail.com">Email</a>
        </nav>
      </header>
      {hash === '#/projects' ? <Projects /> : <Home />}
      </div>
    </main>
  );
};

export default App;
