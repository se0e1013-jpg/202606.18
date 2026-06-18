import React from 'react'

const Header = () => {
  return (
    <header id='header'>
      <h1 className='logo'><a href="/">LOGO</a></h1>
      <nav className='nav'>
        <ul>
            <li><a href="/sub_1">메뉴1</a></li>
            <li><a href="/sub_2">메뉴2</a></li>
            <li><a href="/">메뉴3</a></li>
            <li><a href="/">메뉴4</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
