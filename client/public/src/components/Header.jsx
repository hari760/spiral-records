import spiralLogo from '../assets/spiral_logo.png'




export function Header(){

    return(
        <header> 
           <a href="/">
                <img src={spiralLogo}  alt="Spiral Sounds Logo"/>
           </a>
            <div className="header-text">
                <h1>Spiral Sounds</h1>
                <p className="subhead">The best in vinyl</p>
            </div>
        </header>
    )
}