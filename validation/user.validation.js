const Joi = require("joi");

const CreateUserValidation = Joi.object({
    username : Joi.string().max(100).required(),
    password : Joi.string().max(100).required(),
})

const CreateUserRoleValidation = Joi.object({
    user_id: Joi.number().required(),
    role_id: Joi.number().required()
})

module.exports = {
    CreateUserValidation,
    CreateUserRoleValidation
}
