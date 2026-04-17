const { CreateRoleValidation } = require("../validation/role.validation")
const { Validate } = require("../validation/validation")
const RoleRepository  = require("../repository/role.repository")

const CreateRole = async (request) => {
    request = Validate(CreateRoleValidation, request)
    await RoleRepository.Save(request)
}

const GetAll = async () => {
    const roles = await RoleRepository.FindAll()
    return roles
}

module.exports = {
    CreateRole,
    GetAll
}