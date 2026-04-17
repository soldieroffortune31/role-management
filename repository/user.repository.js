const { pool } = require("../db")

const FindUserAndRoleById = async (userId, role_id, client = pool) => {
    const sql = `
        SELECT 
            a.user_id,
            a.username,
            a.password,
            c.role_id,
            c.name
        FROM 
            users a 
        JOIN
            user_roles b ON a.user_id = b.user_id
        JOIN
            roles c ON b.role_id = c.role_id
        WHERE 
            a.user_id = $1
        AND
            b.role_id = $2`

    const data = await client.query(sql, [userId, role_id])
    return data.rows.length > 0 ? UserBuilder(data.rows) : null
}

const FindUserAndRoleByUsername = async (username, client = pool) => {
    const sql = `
        SELECT 
            a.user_id,
            a.username,
            a.password,
            c.role_id,
            c.name
        FROM 
            users a 
        JOIN
            user_roles b ON a.user_id = b.user_id
        JOIN
            roles c ON b.role_id = c.role_id
        WHERE 
            a.username = $1` 

    const data = await client.query(sql, [username])
    return data.rows.length > 0 ? UserBuilder(data.rows) : null
}

const FindByUsername = async (username, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            users
        WHERE
            username = $1
    `

    const data = await client.query(sql, [username])
    return data.rows.length > 0 ? data.rows[0] : null
}

const FindById = async (userId, client = pool) => {
    const sql = `
        SELECT 
            user_id, username
        FROM
            users
        WHERE
            user_id = $1
    `
    const data = await client.query(sql, [userId])
    return data.rows.length > 0 ? data.rows[0] : null
}

const Save = async (request, client = pool) => {
    const sql = `
        INSERT INTO
            users (username, password)
        VALUES
            ($1, $2)
    `

    await client.query(sql, [request.username, request.password])

}

function UserBuilder(data) {
    return {
        user_id: data[0].user_id,
        username: data[0].username,
        password: data[0].password,
        roles: data.map((el) => ({
            role_id: el.role_id,
            name: el.name
        }))
    }
}

module.exports = {
    FindUserAndRoleByUsername,
    FindUserAndRoleById,
    FindByUsername,
    Save,
    FindById
}