import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function NavBar() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch("/auth/user");

                if (response.status === 401) {
                    setUser(null);
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to retrieve user.");
                }

                const data = await response.json();
                setUser(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, []);

    function handleLogin() {
        window.location.href = "/auth/github";
    }

    async function handleLogout() {
        try {
            const response = await fetch("/auth/logout", {
                method: "POST"
            });

            if (!response.ok) {
                throw new Error("Failed to log out.");
            }

            setUser(null);
            window.location.href = "/";
        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <nav className="navbar">

            <Link to="/" className="nav-brand">
                MyMealPrep
            </Link>

            <ul className="nav-links">
                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/discover">Discover</Link>
                </li>

                <li>
                    <Link to="/myMeals">My Meals</Link>
                </li>
            </ul>

            <div className="auth-controls">
                {loading ? (
                    <span>Loading...</span>
                ) : user ? (
                    <>
                        <span className="nav-username">
                            {user.username}
                        </span>

                        <button
                            className="log-in-bttn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <button
                        className="log-in-bttn"
                        onClick={handleLogin}
                    >
                        Login
                    </button>
                )}
            </div>
        </nav>
    );
}

export default NavBar;