const RoleMenuService = require("../service/rolemenu.service")

const CreateRoleMenu = async (req, res,next) => {
    try {
        
        const result = await RoleMenuService.CreateRoleMenu(req.body)

        return res.status(200).json({
            code: 200,
            message: "Success create role menu"
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    CreateRoleMenu
}