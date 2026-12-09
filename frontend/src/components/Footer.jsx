// website footer

import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer">
            <div className="content-footer">

                <div className="about">
                    <h2>MyMealPrep</h2>
                    <p>Discover meal prep recipes, save your favorite recipes, and simplify your meal preparation for the week!</p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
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
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} MyMealPrep. All rights reserved.</p>
            </div>

        </footer>
    );
}
export default Footer;