const { CreateRoleMenuValidation } = require("../validation/rolemenu.validation")
const { Validate } = require("../validation/validation")
const MenuRepository = require("../repository/menu.repository")
const RoleRepository = require("../repository/role.repository")
const RoleMenuRepository = require("../repository/rolemenu.repository")
const ResponseError = require("../error/response.error")

const CreateRoleMenu = async (request) => {

    request = Validate(CreateRoleMenuValidation, request)

    const menu = await MenuRepository.FindMenuById(request.menu_id)
    if (!menu) {
        throw new ResponseError(400, "Menu is not found")
    }

    const role = await RoleRepository.FindById(request.role_id)
    if (!role) {
        throw new ResponseError(400, "Role is not found")
    }

    const roleMenu = await RoleMenuRepository.FindRoleMenu(request.role_id, request.menu_id)
    if (roleMenu) {
        throw new ResponseError(400, "Role Menu already exists")
    }

    await RoleMenuRepository.Save(request.role_id, request.menu_id)
}

module.exports = {
    CreateRoleMenu
}