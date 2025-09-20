import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'
function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">Mi Tienda</Link>
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <NavLink className="nav-link" to="/">Inicio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/category/categoria1">Categoría 1</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/category/categoria2">Categoría 2</NavLink>
        </li>
      </ul>
      <CartWidget />
    </nav>
  )
}

export default NavBar
