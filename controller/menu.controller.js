const MenuService  = require("../service/menu.service")

const GetMenusByRoleId = async (req, res, next) => {
    try {
        
        const role_id = req.user.role_id
        console.log('role_id', role_id)
        const result = await MenuService.GetMenus(role_id)

        res.status(200).json({
            code: 200,
            message: "Success get menus",
            data: result
        })

    } catch (error) {
        next(error)
    }
}

const CreateMenu = async (req, res, next) => {
    try {
        
        await MenuService.CreateMenus(req.body)
        res.status(200).json({
            code: 200,
            message: "Success create menu"
        })

    } catch (error) {
        next(error)
    }
}

const GetAll = async (req, res, next) => {
    try {

        const result = await MenuService.GelAllMenus()

        res.status(200).json({
            code: 200,
            message: "Success get all menus",
            data: result
        })

    } catch (error) {
        next
    }
}

const GetAllByParent = async (req, res, next) => {
    try {
        
        const { parentId } = req.params
        const result = await MenuService.GetAllMenusByParent(parentId)

        res.status(200).json({
            code: 200,
            message: "Success get all menus",
            data: result
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    GetMenusByRoleId,
    CreateMenu,
    GetAll,
    GetAllByParent
}