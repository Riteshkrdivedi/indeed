import { useEffect, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

const fetchJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
};

const Section = ({ title, children }) => (
  <section className="section">
    <h2>{title}</h2>
    {children}
  </section>
);

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [topSkills, setTopSkills] = useState([]);
  const [skillQuery, setSkillQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState({ projects: [], skills: [], work: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const filteredProjects = useMemo(() => projects || [], [projects]);

  const loadBase = async () => {
    setLoading(true);
    setError("");
    try {
      const [profileData, projectsData, skillsData] = await Promise.all([
        fetchJson(`${API_BASE}/profile`),
        fetchJson(`${API_BASE}/projects`),
        fetchJson(`${API_BASE}/skills/top`)
      ]);
      setProfile(profileData);
      setProjects(projectsData.projects || []);
      setTopSkills(skillsData.skills || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBase();
  }, []);

  const handleSkillSearch = async (event) => {
    event.preventDefault();
    if (!skillQuery.trim()) {
      loadBase();
      return;
    }
    try {
      const data = await fetchJson(`${API_BASE}/projects?skill=${encodeURIComponent(skillQuery)}`);
      setProjects(data.projects || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults({ projects: [], skills: [], work: [] });
      return;
    }
    try {
      const data = await fetchJson(`${API_BASE}/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchResults(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Candidate Profile Playground</p>
          <h1>Ritesh Kumar Divedi</h1>
          <p className="subtitle">Full stack developer building fast, collaborative, cloud-ready products.</p>
        </div>
        <div className="hero-actions">
          <a className="button" href={profile?.links?.portfolio} target="_blank" rel="noreferrer">
            Portfolio
          </a>
          <a className="button ghost" href={profile?.links?.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </header>

      {loading && <p className="status">Loading profile...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && profile && (
        <div className="grid">
          <Section title="Profile">
            <div className="card">
              <p className="name">{profile.name}</p>
              <p>{profile.email}</p>
              <p className="muted">{profile.education?.[0]?.degree}</p>
              <p className="muted">{profile.education?.[0]?.school}</p>
              <p className="muted">{profile.education?.[0]?.year}</p>
              <div className="links">
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={profile.links.portfolio} target="_blank" rel="noreferrer">
                  Portfolio
                </a>
              </div>
            </div>
          </Section>

          <Section title="Skills (Top)">
            <div className="pill-grid">
              {topSkills.slice(0, 12).map((skill) => (
                <span key={skill.skill} className="pill">
                  {skill.skill}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Search by Skill">
            <form className="search" onSubmit={handleSkillSearch}>
              <input
                type="text"
                placeholder="e.g. Next.js"
                value={skillQuery}
                onChange={(event) => setSkillQuery(event.target.value)}
              />
              <button className="button" type="submit">
                Filter Projects
              </button>
              <button className="button ghost" type="button" onClick={() => { setSkillQuery(""); loadBase(); }}>
                Reset
              </button>
            </form>
          </Section>

          <Section title="Search Everything">
            <form className="search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search projects, skills, work..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button className="button" type="submit">
                Search
              </button>
            </form>
            {(searchResults.projects.length || searchResults.skills.length || searchResults.work.length) && (
              <div className="search-results">
                <div>
                  <h3>Projects</h3>
                  <ul>
                    {searchResults.projects.map((project) => (
                      <li key={project.title}>{project.title}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Skills</h3>
                  <ul>
                    {searchResults.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Work</h3>
                  <ul>
                    {searchResults.work.map((job) => (
                      <li key={`${job.role}-${job.company}`}>{job.role} @ {job.company}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </Section>

          <Section title="Projects">
            <div className="cards">
              {filteredProjects.map((project) => (
                <article key={project.title} className="card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="pill-grid">
                    {(project.skills || []).map((skill) => (
                      <span key={`${project.title}-${skill}`} className="pill subtle">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="links">
                    {project.links?.map((link) => (
                      <a key={link} href={link} target="_blank" rel="noreferrer">
                        Project Link
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section title="Work Experience">
            <div className="cards">
              {(profile.work || []).map((job) => (
                <article key={`${job.role}-${job.company}`} className="card">
                  <h3>{job.role}</h3>
                  <p className="muted">{job.company}</p>
                  <p className="muted">{job.start} – {job.end}</p>
                  <ul>
                    {(job.highlights || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Section>
        </div>
      )}

      <footer className="footer">
        <p>API: {API_BASE}</p>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  );
}