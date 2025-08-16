import jwt from "jsonwebtoken";
export function auth(role) {
  return (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token" });
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (role && decoded.role !== role) throw new Error();
      req.user = decoded;
      next();
    } catch {
      res.status(403).json({ error: "Forbidden" });
    }
  };
}
