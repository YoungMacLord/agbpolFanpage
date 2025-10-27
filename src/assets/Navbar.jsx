import leafLogo from '/leafLogo.png'
import './navbar.css'

function Navbar() {
    return(
        <header>
            <nav>
                <a href='/'>
                    <img src={leafLogo} alt="Leaf Logo"></img>
                    <span className='agbpolText'>a great big pile of leaves</span>
                </a>
            </nav>
        </header>
    )
}


// probably a good practice to include these semicolons
// even if it doesn't throw an error it was causing me to not be able to
// import this function in App.jsx. Wouldn't throw an error in vs code
// but it threw an error in console on local host.
export default Navbar;