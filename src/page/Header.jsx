import search from "../img/search.svg"
import user from "../img/user.svg"
import shopping from "../img/shopping-cart.svg"
import arrow from "../img/arrow_bottom.svg"
function Header () {
    return (
        <header className="header">
            <div className="container">
                <div className="header_inner">
                    <h1 className="header_logo"><b className="header_color">M</b>odeva</h1>
                   <ul>
                    <nav className="header_nav">
                        <li><a href="/" className="header_nav_link header_nav_right">Catalog</a><img className="header_nav_icon" src={arrow} alt="arrow_bottom" /></li>
                        <li><a href="/" className="header_nav_link">Sale</a></li>
                        <li><a href="/" className="header_nav_link">New Arrival</a></li>
                        <li><a href="/" className="header_nav_link">About</a></li>
                    </nav>
                   </ul>
                    <form className="header_form">
                        <div className="header_search_input">
                            <img className="header_search" src={search} alt="search" />
                            <input className="header_input" type="search" placeholder="Search" />
                        </div>
                        <div className="header_icons">
                            <img src={user} alt="user" />
                            <img src={shopping} alt="shopping" />
                        </div>
                    </form>
                </div>
            </div>
        </header>
    )
}

export default Header