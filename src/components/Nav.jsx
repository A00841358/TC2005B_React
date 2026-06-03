import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div>
        <Link to="/">Inicio</Link>
        <Link to="/Count">Count</Link>
        <Link to="/Profile">Profile</Link>
    </div>
  )
}

export default Nav;