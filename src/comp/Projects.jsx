import { Link } from 'react-router-dom'

const applications = [
  { number: '01', name: 'Study Planner', description: 'A calm little list for the next thing you need to do.', path: '/projects/studyPlanner', category: 'TASKS · LOCAL SAVE', icon: '☑', color: 'card-sky' },
  { number: '02', name: 'Player Profiles', description: 'Meet the players through reusable cards and props.', path: '/projects/playersList', category: 'COMPONENTS · PROPS', icon: '◎', color: 'card-yellow' },
  { number: '03', name: 'Campus Market', description: 'Gather useful supplies for class and study time.', path: '/projects/campusMarket', category: 'PRODUCTS · CART', icon: '▧', color: 'card-green' },
]

function Projects() {
  return (
    <section className="project-section" id="project-menu">
      <div className="section-heading"><div><p className="eyebrow">PICK A PAGE</p><h2>Three things we made.</h2></div><span className="section-side-note">CLASS PROJECTS <b>↘</b></span></div>
      <div className="project-grid">
        {applications.map(project => <Link to={project.path} className={`project-card ${project.color}`} key={project.path}>
          <div className="project-top"><span className="project-icon">{project.icon}</span><span className="project-number">{project.number}</span></div>
          <p className="project-category">{project.category}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
          <div className="project-open"><span>Open project</span><b>↗</b></div>
        </Link>)}
      </div>
    </section>
  )
}

export default Projects
