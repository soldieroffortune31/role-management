require('dotenv').config();
const jwt = require("jsonwebtoken")
const JWT_SECRET = process.env.JWT_SECRET

const GenerateToken = async (data) => {
    const token = await jwt.sign({
        user_id: data.user_id,
        username: data.username,
        role_id: data.roles[0].role_id,
        role_name: data.roles[0].name
    }, JWT_SECRET)

    return token
}

const GenerateTokenWithoutRole = async (data) => {
    const token = await jwt.sign({
        user_id: data.user_id,
        username: data.username,
        role_id: null,
        role_name: null
    }, JWT_SECRET)

    return token
}

const VerifyToken = (token) => {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded
}

module.exports = {
    GenerateToken,
    GenerateTokenWithoutRole,
    VerifyToken
}