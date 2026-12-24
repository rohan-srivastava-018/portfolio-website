import React from 'react';
import Name from './Name';
import { FaRocket, FaSatellite } from 'react-icons/fa';
import { GiGalaxy, GiRadarSweep } from 'react-icons/gi';
import resume from './assets/Rohan_Resume.pdf';
import photo from './assets/photo.jpg';

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const L3HARRIS = 'https://www.l3harris.com/capabilities/space';
const CRA = 'https://cosmo.gatech.edu/';

const current = [
  {
    years: '2025–present',
    Icon: GiRadarSweep,
    text: (
      <>
        Software engineer at{' '}
        <Link href="https://www.anduril.com/air-defense">Anduril Industries</Link>, on the Air
        Defense Autonomy team. I build robotics software and tracking & state-estimation
        algorithms
      </>
    ),
  },
];

const previous = [
  {
    years: '2023–2025',
    Icon: FaSatellite,
    text: <>Computer vision and image registration at <Link href={L3HARRIS}>L3Harris</Link></>,
  },
  {
    years: '2022',
    Icon: FaRocket,
    text: <>Interned at <Link href={L3HARRIS}>L3Harris</Link>, on satellite propagation in cislunar space</>,
  },
  {
    years: '2021',
    Icon: GiGalaxy,
    text: <>Studied early black holes at the <Link href={CRA}>Georgia Tech Center for Relativistic Astrophysics</Link></>,
  },
];

const Entries = ({ items }) => (
  <ul className="entries">
    {items.map(({ years, Icon, text }) => (
      <li className="entry" key={years}>
        <span className="meta">{years}</span>
        <Icon className="icon" aria-hidden="true" />
        <p>{text}</p>
      </li>
    ))}
  </ul>
);

const App = () => (
  <main>
    <div className="side">
      <img className="photo" src={photo} alt="Rohan at a lookout in front of a rainbow" />
    </div>
    <div className="content">
      <header>
        <h1>
          <a className="home" href="#/" aria-label="Rohan Srivastava">
            <Name />
          </a>
        </h1>
        <nav>
          <Link href={resume}>Resume</Link>
          <Link href="https://github.com/rohan-srivastava-018">GitHub</Link>
          <Link href="https://www.linkedin.com/in/rohan018/">LinkedIn</Link>
          <a href="mailto:rohan.srivastava018@gmail.com">Email</a>
        </nav>
      </header>

      <section>
        <h2>Currently</h2>
        <Entries items={current} />
      </section>

      <section>
        <h2>Previously</h2>
        <Entries items={previous} />
        <p className="aside">
          I studied physics and computer science at Georgia Tech. Outside work I like basketball,
          golf, music, and travel.
        </p>
      </section>
    </div>
  </main>
);

export default App;
