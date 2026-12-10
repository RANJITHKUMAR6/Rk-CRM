// Locks the public demo accounts down so they can be explored but not used as a real system.
//  - Read-only: any write request (POST/PUT/DELETE) from a demo account is refused.
//  - Short sessions: a demo login stops working 30 minutes after it was issued.
// Normal accounts are not affected at all.
const DEMO_EMAILS = ["demo.hr@rk-crm.com", "demo.employee@rk-crm.com"];
const DEMO_SESSION_MS = 30 * 60 * 1000;

module.exports = function registerDemoGuard(app, jwt, JWT_SECRET) {
  app.use("/api", function (req, res, next) {
    const header = req.headers["authorization"];
    const token = header && header.split(" ")[1];
    if (!token) return next();

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      return next(); // invalid token: the normal auth middleware will reject it
    }
    if (!DEMO_EMAILS.includes(decoded.email)) return next();

    // Demo session expired -> frontend sees 401 and returns to the login screen
    if (Date.now() - decoded.iat * 1000 > DEMO_SESSION_MS) {
      return res.status(401).json({ message: "Demo session ended (30 min limit). Please log in again." });
    }

    // Demo accounts are read-only
    if (req.method !== "GET") {
      return res.status(423).json({ message: "Demo mode is read-only. Clone the repo to try all features." });
    }
    next();
  });
};
