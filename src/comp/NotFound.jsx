import { Link } from 'react-router-dom'
function NotFound() {
  return <section className="page inner-page not-found"><p className="eyebrow">404 · LOST IN THE ROUTES</p><h1>That page isn’t here.</h1><p>Try the navigation menu or head back to the project home.</p><Link className="hero-button" to="/">Back to Home ↗</Link></section>
}
export default NotFound
