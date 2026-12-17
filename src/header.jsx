import { ShoppingCart, House, Bold } from "lucide-react";
function Header() {
 function handleSearch(event) {
    event.preventDefault();

    alert("Searching products...");
}   
    return (
        <header className="header">

            {/* LEFT: LOGO */}
            <div className="logo">
                <h2>TRENDY KITS</h2>
            </div>

            {/* MIDDLE: SEARCH */}
            <div className="search">
                 <form onSubmit={handleSearch}>
                <input
                    type="search"
                    placeholder="Search products
                     and brands..."
                />
                <button type="submit">
            Search
        </button>

    </form>
            </div>

            {/* RIGHT: NAVIGATION */}
            <nav className="links">
                <ul>
                    <li className="account">
                        <a href="/account">ACCOUNT</a>
                        <ul className="dropdown">
                            <li><a href="/signin">Sign in</a></li>
                            <li><a href="/orders">Orders</a></li>
                        </ul>
                    </li>

                    <li><a href="/about">ABOUT</a></li>

                    <li>
                        <a href="/cart" aria-label="Shopping cart">
                        <ShoppingCart size={22} />
                        </a>
                    </li>
                </ul>
            </nav>

        </header>
    );
}

export default Header;
