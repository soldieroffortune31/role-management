const { pool } = require("../db")

const FindByUserIdAndRoleId = async (userId, roleId, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            user_roles
        WHERE
            user_id = $1
        AND
            role_id = $2
    `

    const data = await client.query(sql, [userId, roleId])
    return data.rows.length > 0 ? data.rows[0] : null
}

const Save = async (request, client = pool) => {
    const sql = `
        INSERT INTO
            user_roles (user_id, role_id)
        VALUES
            ($1, $2)
    `
    const data = await client.query(sql, [request.user_id, request.role_id])
}

module.exports = {
    FindByUserIdAndRoleId,
    Save
}