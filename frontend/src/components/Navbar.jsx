// Reusable navigation bar

//Link component from rrd
import {Link} from "react-router-dom";

function NavBar() {
    return(
        
        <nav className="navbar">
            
            {/* Navigation link to home page by clicking on logo*/}
            <Link to='/' className="nav-brand">
                MyMealPrep
            </Link>

        {/* NavBar links to home, discover recipes, and user saved meals */}
            <ul className="nav-links">
                <li>
                    <Link to='/'>Home</Link>
                </li>

                <li>
                    <Link to='/discover'>Discover</Link>
                </li>

                <li>
                    <Link to='/myMeals'>My Meals</Link>
                </li>
                
            </ul>

            {/* Login button */}
            <button className='log-in-bttn'>Login</button>
        </nav>
    );
}

export default NavBar;