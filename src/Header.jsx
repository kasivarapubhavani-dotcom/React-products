function Header({ cartCount }) {
  return (
    <header
      style={{
        background: "linear-gradient(to right,#4f46e5,#7c3aed)",
        color: "white",
        padding: "15px 40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2> MyStore</h2>

        <nav>
          <a href="#home" style={linkStyle}>Home</a>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </nav>

        <h3>
          Cart  {cartCount}
        </h3>

      </div>
    </header>
  );
}


const linkStyle = {
  color:"white",
  textDecoration:"none",
  margin:"0 15px",
  fontSize:"18px"
};


export default Header;