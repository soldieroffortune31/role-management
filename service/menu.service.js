const ResponseError = require("../error/response.error");
const MenuRepository = require("../repository/menu.repository");
const { CreateMenuValidation } = require("../validation/menu.validation");
const { Validate } = require("../validation/validation");


const GetMenus = async (roleId) => {
    const Menus = MenuRepository.FindMenusByRoleId(roleId)
    return Menus
}

const CreateMenus = async (request) => {
    request = Validate(CreateMenuValidation, request)

    console.log('parent_id', request.parent_id)
    if (request.parent_id) {
        const menuParent = await MenuRepository.FindMenuById(request.parent_id)
        if (!menuParent) {
            throw new ResponseError(400, "Parent menu is not found")
        }
    }

    await MenuRepository.Save(request)
}

const GelAllMenus = async () => {
    const menus = MenuRepository.FindAll()
    return menus
}

const GetAllMenusByParent = async (parentId) => {
    const menus = await MenuRepository.FindByParent(parentId)
    return menus
}

module.exports = {
    GetMenus,
    CreateMenus,
    GelAllMenus,
    GetAllMenusByParent
}