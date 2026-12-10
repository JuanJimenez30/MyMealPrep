function getCurrentUser(req, res) {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "You are not logged in." });
    }

    res.status(200).json({ id: req.user.id, username: req.user.username });
}

function logout(req, res) {
    req.logout((error) => {
        if (error) {
            console.error(error);

            return res.status(500).json({
                message: "Failed to log out."
            });
        }

        req.session.destroy((error) => {
            if (error) {
                console.error(error);

                return res.status(500).json({
                    message: "Failed to destroy session."
                });
            }

            res.clearCookie("connect.sid");

            res.status(200).json({
                message: "Logged out successfully."
            });
        });
    });
}

module.exports = { getCurrentUser, logout };