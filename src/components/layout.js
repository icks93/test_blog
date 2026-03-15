import React from 'react'
import { Link } from 'gatsby'

const Layout = ({ children }) => (
  <div>
    <header>
      <Link to="/">
        <img src="/images/blogicon.png" alt="Blog Icon" />
      </Link>
      <nav>
        <ul>
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/about">ABOUT</Link></li>
          <li><Link to="/blog">BLOG</Link></li>
        </ul>
      </nav>
    </header>
    <main>{children}</main>
    <footer>
      <img src="/images/blogfavicon.png" alt="Favicon" />
    </footer>
  </div>
)

export default Layout
