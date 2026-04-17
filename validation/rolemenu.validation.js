const Joi = require("joi");

const CreateRoleMenuValidation = Joi.object({
    role_id: Joi.number().required(),
    menu_id: Joi.number().required()
})

module.exports = {
    CreateRoleMenuValidation
}