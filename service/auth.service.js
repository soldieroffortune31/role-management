require('dotenv').config();
const ResponseError = require("../error/response.error");
const bcrypt = require("bcrypt")
const { Validate } = require("../validation/validation")
const { LoginValidation, SelectRoleValidation } = require("../validation/auth.validation")
const UserRepository = require("../repository/user.repository");
const { GenerateToken, GenerateTokenWithoutRole } = require('../helper/token.helper');


const Login = async (request) => {

    request = Validate(LoginValidation, request)

    const User = await UserRepository.FindUserAndRoleByUsername(request.username)

    if (!User) {
        throw new ResponseError(400, "Username not found")
    }

    const isValidPassword = await bcrypt.compare(request.password, User.password)
    if (!isValidPassword) {
        throw new ResponseError(401, "Username or passwor wrong")
    }

    delete User.password

    if (User.roles.length > 1) {
        const token = await GenerateTokenWithoutRole(User)

        User.token = token
        User.role_id = null
        User.role_name = null

        return User
    }

    const token = await GenerateToken(User)
    User.token = token
    User.role_id = User.roles[0].role_id
    User.role_name = User.roles[0].name

    return User 
}

const SelectRole = async (user, request) => {
    
    request = Validate(SelectRoleValidation, request)

    if (user.user_id !== request.user_id ) {
        throw new ResponseError(401, "Unauthorized")
    }

    const User = await UserRepository.FindUserAndRoleById(user.user_id, request.role_id)
    if (!User) {
        throw new ResponseError(400, "Username not found")
    }

    delete User.password
    
    const token = await GenerateToken(User)
    
    User.token = token
    User.role_id = request.role_id
    User.role_name = User.roles[0].name

    return User 
}

module.exports = {
    Login,
    SelectRole
}