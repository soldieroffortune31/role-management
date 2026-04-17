const UserService = require("../service/user.service")

const Create = async (req, res, next) => {
    try {
        
        const result = await UserService.CreateUser(req.body)

        res.status(200).json({
            code: 200,
            message: "Success create user"
        })

    } catch (error) {
        next(error)
    }
}

const CreateUserRole = async (req, res, next) => {
    try {
        
        const body = req.body

        const result = await UserService.CreateUserRole(body)

        res.status(200).json({
            code: 200,
            message: "Success create user role"
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    Create,
    CreateUserRole
}