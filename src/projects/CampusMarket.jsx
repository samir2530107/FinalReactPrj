import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const products = [
  { id: 1, name: 'Lecture Notebook', category: 'Stationery', price: 6.5, icon: '📓' },
  { id: 2, name: 'Campus Backpack', category: 'Bags', price: 34, icon: '🎒' },
  { id: 3, name: 'Highlighter Set', category: 'Stationery', price: 5.25, icon: '🖍️' },
  { id: 4, name: 'Scientific Calculator', category: 'Study Tools', price: 19.99, icon: '🧮' },
  { id: 5, name: 'USB Flash Drive', category: 'Tech', price: 8.75, icon: '💾' },
  { id: 6, name: 'Reusable Water Bottle', category: 'Campus Life', price: 12.5, icon: '🥤' },
  { id: 7, name: 'Sticky Notes Pack', category: 'Stationery', price: 3.5, icon: '🗒️' },
  { id: 8, name: 'Graph Paper Pad', category: 'Study Tools', price: 4, icon: '📈' },
]

function ShoppingCart() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [studyQuote, setStudyQuote] = useState(null)
  const [quoteLoading, setQuoteLoading] = useState(true)
  const [quoteError, setQuoteError] = useState(false)
  const [quoteRetry, setQuoteRetry] = useState(0)

  useEffect(() => {
    let ignoreResult = false

    async function loadStudyQuote() {
      setQuoteLoading(true)
      setQuoteError(false)
      try {
        const response = await fetch('https://dummyjson.com/quotes/random')
        if (!response.ok) throw new Error('Could not load a study quote.')
        const data = await response.json()
        if (!ignoreResult) setStudyQuote(data)
      } catch {
        if (!ignoreResult) setQuoteError(true)
      } finally {
        if (!ignoreResult) setQuoteLoading(false)
      }
    }

    loadStudyQuote()
    return () => { ignoreResult = true }
  }, [quoteRetry])

  function addToCart(product) {
    setCart(previousCart => {
      const existing = previousCart.find(item => item.id === product.id)
      if (existing) return previousCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  function changeQuantity(productId, amount) {
    setCart(previousCart => previousCart.map(item => item.id === productId ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0))
  }

  const shownProducts = products.filter(product => `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase()))
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="page application-page">
      <div className="page-intro-row"><div><p className="eyebrow">PROJECT 03 · PRODUCTS, CART &amp; FETCH</p><h1 className="page-title">Campus Market</h1><p className="page-subtitle">Everyday school supplies for classes, study sessions, and campus life.</p></div><span className="page-number">05 / 05</span></div>
      <Link className="back-link" to="/">← Home / all projects</Link>

      <aside className="study-quote" aria-live="polite">
        <span className="quote-icon">✦</span>
        <div><p className="eyebrow">A LITTLE STUDY INSPIRATION · PUBLIC API</p>{quoteLoading ? <p className="quote-message">Loading a thought for today…</p> : quoteError ? <p className="quote-message">Couldn’t load today’s quote. <button className="quote-retry" onClick={() => setQuoteRetry(quoteRetry + 1)}>Try again</button></p> : <><p className="quote-message">“{studyQuote?.quote}”</p><small>— {studyQuote?.author}</small></>}</div>
      </aside>

      <div className="shop-toolbar"><label className="shop-search">Find a campus item<input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search notebooks, bags, study tools…" /></label><span>{shownProducts.length} items available</span></div>
      <div className="shop-layout">
        <div>
          {shownProducts.length === 0 ? <p className="empty-message">No matching items. Try another search.</p> : <div className="product-grid">{shownProducts.map(product => <article className="product-card" key={product.id}>
            <div className="campus-item-image"><span>{product.icon}</span></div>
            <p className="api-product-category">{product.category}</p><h4>{product.name}</h4>
            <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="small-button" onClick={() => addToCart(product)}>Add to cart</button></div>
          </article>)}</div>}
        </div>
        <aside className="cart-box"><div className="cart-heading"><div><p className="eyebrow">YOUR ORDER</p><h3>Cart <span>{itemCount}</span></h3></div><span className="cart-icon">🛍️</span></div>
          {cart.length === 0 ? <p className="empty-message">Your cart is empty. Add a campus item to get started.</p> : <ul className="cart-list">{cart.map(item => <li key={item.id}><div><strong>{item.icon} {item.name}</strong><small>${item.price.toFixed(2)} each</small><div className="quantity-controls"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button></div></div><strong>${(item.price * item.quantity).toFixed(2)}</strong></li>)}</ul>}
          <div className="total-line"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
        </aside>
      </div>
      <p className="api-note">The study quote is loaded from DummyJSON. All listed prices are sample values; this is not a real checkout.</p>
    </section>
  )
}

export default ShoppingCart
