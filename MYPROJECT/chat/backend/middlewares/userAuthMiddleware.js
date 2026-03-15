const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token   // 👈 from Cookie header

    if (!token) {
      return res.status(401).json({ message: "Not authenticated" })
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY)
    if(!decoded)
    {
      return res.status(401).json({
        message: "Not authenticated"
      })
    }

    req.user = decoded   // { id, email, role, ... }

    next()
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" })
  }
}

module.exports = authMiddleware
 