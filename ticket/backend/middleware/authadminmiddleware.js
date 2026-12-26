const jwt = require('jsonwebtoken');

const authadminmiddleware = async (req, res, next) => {
    try {
        const tt = req.headers.authorization
        if (!tt) {
            return res.status(401).json("no token provided");
        }
        const tokenn = tt.split(" ")[1];
        if (!tokenn) {
            return res.status(401).json("no token provided");
        }
        const finaltoken = jwt.verify(tokenn, process.env.JWT_ADMIN_SECRET);
        req.admin = finaltoken;
        next();
    } catch (error) {
        return res.status(401).json("invalid or expired token");
    }
}

module.exports = authadminmiddleware;