const { pool } = require("../db")

const FindById = async (role_id, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            roles
        WHERE 
            role_id = $1
    `

    const data = await client.query(sql, [role_id])
    return data.rows.length > 0 ? data.rows[0] : null
}

const Save = async (request, client = pool) => {
    const sql = `
        INSERT INTO
            roles (name)
        VALUES ($1)
    `
    const data = await client.query(sql, [request.name])
}

const FindAll = async (params, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            roles
    `
    const data = await client.query(sql, [])
    return data.rows
}

module.exports = {
    FindById,
    Save,
    FindAll
}