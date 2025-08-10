export function TopBar(props){



    return(
        <div className="top-banner">
            <button className="menu-toggle" aria-label="Toggle menu">☰</button>
            <nav className="header-menu" aria-label="Main menu">
                <a href="#">Login</a>
                <a href="#">Cart</a>
                <form role="search">
                    <label htmlFor="search-input" className="visually-hidden">Search products</label>
                    <input type="text" placeholder="Search..." id="search-input" onChange = {(event)=>props.setSearch(event.target.value)}/>
                </form>
            </nav>
        </div>
    )
}


