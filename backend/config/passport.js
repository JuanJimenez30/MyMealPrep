const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const userModel = require("../models/userModel");

console.log("GitHub Callback URL:", process.env.GITHUB_CALLBACK_URL);
console.log("Frontend URL:", process.env.FRONTEND_URL);

passport.use(new GitHubStrategy({ clientID: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET, callbackURL: process.env.GITHUB_CALLBACK_URL, state: true }, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await userModel.findOrCreateUser(profile.id, profile.username);

        return done(null, user);
    }
    catch (error) {
        return done(error);
    }})
);

passport.serializeUser((user, done)=> {
    done(null, user.id);
});

passport.deserializeUser(async (id, done)=> {
    try{
        const user = await userModel.getUserById(id);

        return done(null, user || false);
    }
    catch(error){
        return done(error);
    }
});

module.exports = passport;