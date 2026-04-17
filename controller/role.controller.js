const RoleService = require("../service/role.service")

const Create = async (req, res, next) => {
    try {
        
        const result = await RoleService.CreateRole(req.body)

        res.status(200).json({
            code: 200,
            message: "Success crete role"
        })

    } catch (error) {
        next(error)
    }
}

const GetAll = async (req, res, next) => {
    try {
        
        const result = await RoleService.GetAll()

        res.status(200).json({
            code: 200,
            message: "Success get all roles",
            data: result
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    Create,
    GetAll
}