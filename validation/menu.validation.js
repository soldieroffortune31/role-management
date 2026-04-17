const Joi = require("joi");

const CreateMenuValidation = Joi.object({
    name: Joi.string().max(30).required(),
    parent_id: Joi.number().allow(null),
    path: Joi.string().max(50).allow(null),
    order_no: Joi.number().required()
})

module.exports = {
    CreateMenuValidation
}