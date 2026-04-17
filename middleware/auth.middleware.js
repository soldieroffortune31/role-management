const jwt = require('jsonwebtoken');
const UserRepository = require("../repository/user.repository");
const { VerifyToken } = require('../helper/token.helper');

const VerifyTempToken = async (req, res, next) => {
    const token = req.header('Authorization') && req.header('Authorization').split(' ')[1];

    if (!token) {
        return res.status(401).json({code : 401, message : "Unauthorized"});
    }

    try {
        const decoded = VerifyToken(token)
        if (!decoded.username || !decoded.user_id) {
            return res.status(400).json({
                code: 401,
                message: "Invalid Token"
            })
        }
        
        if (decoded.role_id) {
            return res.status(403).json({
                code: 403,
                message: "Forbidden Access"
            })
        }

        req.user = decoded;
        next();
    } catch (error) {
        console.error(err);
        res.status(400).json({code : 400, message : err.message})
    }
}

const AuthMiddleware = async (req, res, next) => {
    const token = req.header('Authorization') && req.header('Authorization').split(' ')[1];

    if (!token) {
        return res.status(401).json({code : 401, message : "Unauthorized"});
    }
    
    try {
        const decoded = VerifyToken(token)
        if (!decoded.username || !decoded.user_id) {
            return res.status(400).json({
                code: 401,
                message: "Invalid Token"
            })
        }

        if (!decoded.role_id) {
            return res.status(403).json({
                code: 403,
                message: "Forbidden Access"
            })
        }

        req.user = decoded;
        next();
    } catch (error) {
        console.error(err);
        res.status(400).json({code : 400, message : err.message})
    }
}

module.exports = {
    VerifyTempToken,
    AuthMiddleware
}