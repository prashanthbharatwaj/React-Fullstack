import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="logo-row">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">Vite + React + TypeScript</p>
          <h1 id="page-title">React Fullstack starter</h1>
          <p>
            A bootstrapped React application with fast local development,
            type-checking, linting, and production builds ready to extend.
          </p>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <section className="feature-card" aria-labelledby="included-title">
        <h2 id="included-title">Included</h2>
        <ul>
          <li>React 19 application entrypoint with strict mode enabled</li>
          <li>TypeScript configuration for app and build tooling</li>
          <li>Vite dev server, preview server, and production build</li>
          <li>ESLint setup for React hooks and refresh-safe components</li>
        </ul>
      </section>
    </main>
  )
}

export default App
