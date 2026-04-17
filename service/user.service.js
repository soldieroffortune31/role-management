const { CreateUserValidation, CreateUserRoleValidation } = require("../validation/user.validation")
const { Validate } = require("../validation/validation")
const UserRepository = require("../repository/user.repository")
const UseRoleRepository = require("../repository/userrole.repository")
const RoleRepository = require("../repository/role.repository")
const ResponseError = require("../error/response.error")
const bcrypt = require("bcrypt")
const { request } = require("express")

const CreateUser = async (request) => {
    request = Validate(CreateUserValidation, request)

    const user = await UserRepository.FindByUsername(request.username)
    if (user) {
        throw new ResponseError(400, "Username already exists")
    }

    request.password = await bcrypt.hash(request.password, 10)

    await UserRepository.Save(request)
}

const CreateUserRole = async (request) => {
    request = Validate(CreateUserRoleValidation, request)

    const user = await UserRepository.FindById(request.user_id)
    if (!user) {
        throw new ResponseError(404, "User not found")
    }

    const role = await RoleRepository.FindById(request.role_id)
    if (!role) {
        throw new ResponseError(404, "Role not found")
    }

    const userRole = await UseRoleRepository.FindByUserIdAndRoleId(request.user_id, request.role_id)
    if (userRole) {
        throw new ResponseError(400, "User role already exists")
    }

    await UseRoleRepository.Save(request)
}

module.exports = {
    CreateUser,
    CreateUserRole
}