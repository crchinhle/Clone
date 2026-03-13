const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "123456";

exports.loginPage = (req, res) => {
  if (req.session.isAdmin) {
    return res.redirect("/admin");
  }

  res.render("login", { error: null, demoUsername: ADMIN_USERNAME, demoPassword: ADMIN_PASSWORD });
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    req.session.adminUser = username;
    return res.redirect("/admin");
  }

  res.status(401).render("login", {
    error: "Invalid username or password",
    demoUsername: ADMIN_USERNAME,
    demoPassword: ADMIN_PASSWORD
  });
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/admin/login");
  });
};