// src/Header.tsx
// 1. PLACE THE INTERFACE HERE (At the top)

interface HeaderProps {
  title: string;
  version: number;
}

// You MUST add the ({ title, version }: HeaderProps) part here!
function Header({ title, version }: HeaderProps) {
  const siteName: string = "My React Journey 2026";

  return (
    <header style={{ backgroundColor: '#282c34', padding: '10px', color: 'white' }}>
      <h1>{title}</h1> 
      <p>Version: {version}</p>
      
      <nav>
        {/* Make sure this is 'gap', not 'listGap' */}
        <ul style={{ display: 'flex', gap: '15px', listStyle: 'none' }}>
          <li>Home</li>
          <li>Blog</li>
          <li>About</li>
        </ul>
      </nav>
      <small>{siteName}</small>
    </header>
  );
}

export default Header;