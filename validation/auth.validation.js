const Joi = require("joi");

const LoginValidation = Joi.object({
    username : Joi.string().max(100).required(),
    password : Joi.string().max(100).required(),
})

const SelectRoleValidation = Joi.object({
    user_id : Joi.number().required(),
    role_id : Joi.number().required(),
})

module.exports = {
    LoginValidation,
    SelectRoleValidation
}