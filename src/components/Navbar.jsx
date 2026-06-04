function Navbar() {
  return (
    <>
      <div className="navbar">
        <div className="nav-logo border">
          <div className="logo"></div>
        </div>

        <div className="nav border">
          <p className="add-f">Deliver To</p>
          <div className="icon">
            <i className="fa-solid fa-location-dot"></i>
            <p className="add-s">India</p>
          </div>
        </div>

        <div className="nav-search">
          <select className="searchselect">
            <option>All</option>
            <option>Books</option>
            <option>Beauty</option>
            <option>Electronics</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon.in"
            className="searchbar"
          />

          <button className="mlogo">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>

        <div className="nav-signin border">
          <p className="signin">Hello, sign in</p>
          <p className="acc">Account & Lists</p>
        </div>

        <div className="cart border">
          <i className="fa-solid fa-cart-shopping"></i>
          <p className="acc">Cart</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;
