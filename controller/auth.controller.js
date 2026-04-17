const AuthService = require("../service/auth.service")

const Login = async (req, res, next) => {
    try {
        
        const result = await AuthService.Login(req.body)

        res.status(200).json({
            code: 200,
            message: "Success login",
            data: result
        })

    } catch (error) {
        next(error)
    }
}

const SelectRole = async (req, res, next) => {
    try {
        
        const user = req.user
        const body = req.body

        const result = await AuthService.SelectRole(user, body)

        res.status(200).json({
            code: 200,
            message: "Success login",
            data: result
        })


    } catch (error) {
        next(error)
    }
}

module.exports = {
    Login,
    SelectRole
}