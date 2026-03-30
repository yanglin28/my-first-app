// src/Header.tsx

function Header() {
  const siteName: string = "My React Journey 2026";

  return (
    <header style={{ backgroundColor: '#282c34', padding: '10px', color: 'white' }}>
      <h1>{siteName}</h1>
      <nav>
        <ul style={{ display: 'flex', listGap: '15px', listStyle: 'none' }}>
          <li>Home </li>
          <li>Blog </li>
          <li>About </li>
        </ul>
      </nav>
    </header>
  );
}

// This allows other files to "see" and use this component
export default Header;