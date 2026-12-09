import Projects from './Projects.jsx'

function Home() {
  return (
    <div className="page home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span>✳</span> SAMIR MAGAR · REACT CLASS PORTFOLIO</p>
          <h1>Curiosity<br/>in <em>motion.</em></h1>
          <p className="hero-description">From code and chess to Korean study and football, this is my space for learning by building useful things with React.</p>
          <a href="#project-menu" className="hero-button">Explore my projects <span>↘</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun-shape"/><div className="orbit-line orbit-a"/><div className="orbit-line orbit-b"/>
          <span className="art-label label-one">{`{ }`}</span><span className="art-label label-two">♞ &nbsp; checkmate</span><span className="art-plus">+</span>
        </div>
        <div className="hero-index"><span>PORTFOLIO · 2026</span><span>LEARN · BUILD · REPEAT</span></div>
      </section>

      <section className="team-band single-team-band">
        <div className="team-heading"><p className="eyebrow">THE PERSON</p><h2>Samir Magar</h2></div>
        <div className="team-person"><span className="initials">SM</span><div><small>STUDENT ID</small><strong>2530107</strong><span>Information Technology</span></div></div>
        <div className="team-details"><small>FROM NEPAL · STUDYING IN SOUTH KOREA</small><strong>Football · films · books · code</strong></div>
        <div className="team-stamp">MADE<br/>WITH CURIOSITY<br/><b>✳</b></div>
      </section>

      <Projects />
      <section className="learning-strip"><span className="eyebrow">CURRENT INTERESTS</span><div><span>한국어 · Korean</span><span>Chess</span><span>Programming</span><span>React</span><span>Football</span></div></section>
    </div>
  )
}

export default Home
