const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const pool = require("./database");
const { validPassword } = require("../lib/passwordUtils.js");

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const { rows } = await pool.query(
        "SELECT * FROM  users WHERE username = $1",
        [username],
      );
      const user = rows[0];

      if (!user) {
        return done(null, false);
      }

      const isValid = validPassword(password, user.hash, user.salt);
      console.log(user);

      if (isValid) {
        return done(null, user);
      }

      return done(null, false);
    } catch (error) {
      return done(error);
    }
  }),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1;", [
      id,
    ]);
    const user = rows[0];

    done(null, user);
  } catch (error) {
    done(error);
  }
});
