const jwt = require("jsonwebtoken");
const authmiddleware = (req, res, next) => {
    try {
        const tok = req.headers.authorization;
        if (!tok) {
            return res.status(401).json({
                message: "No token provided"
            });
        }
        if (!tok.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Invalid authorization format"
            });
        }

        const data = tok.split(" ")[1];

        if (!data) {
            return res.status(401).json({
                message: "Token is missing"
            });
        }

        const decoded = jwt.verify(
            data,
            process.env.JWT_SECRET
        );
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authmiddleware;