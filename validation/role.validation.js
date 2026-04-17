const Joi = require("joi");

const CreateRoleValidation = Joi.object({
    name : Joi.string().max(100).required()
})

module.exports = {
    CreateRoleValidation
}
