const { pool } = require("../db")

const FindRoleMenu = async (roleId, menuId, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            role_menus
        WHERE
            role_id = $1
        AND
            menu_id = $2
    `

    const data = await client.query(sql, [roleId, menuId])
    return data.rows > 0 ? data.rows[0] : null
}

const Save = async (roleId, menuId, client = pool) => {
    const sql = `
        INSERT INTO
            role_menus (role_id, menu_id)
        VALUES
            ($1, $2)
    `

    await client.query(sql, [roleId, menuId])
}

module.exports = {
    FindRoleMenu,
    Save
}