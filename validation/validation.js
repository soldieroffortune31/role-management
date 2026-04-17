const ResponseError = require("../error/response.error");

const Validate = (schema, request) => {
    const result = schema.validate(request, {
        abortEarly : false,
        allowUnkown : false
    })

    if(result.error){
        throw new ResponseError(400, result.error.message)
    }else{
        return result.value
    }
}


module.exports = {
    Validate
}