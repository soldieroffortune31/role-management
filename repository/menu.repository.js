const { pool } = require("../db")

const FindMenusByRoleId = async (roleId, client = pool) => {
    const sql = `
        WITH RECURSIVE menu_tree AS (
            SELECT 
                m.menu_id,
                m.name,
                m.parent_id,
                m.order_no
            FROM menus m
            JOIN role_menus rm ON rm.menu_id = m.menu_id
            WHERE rm.role_id = $1

            UNION

            SELECT 
                parent.menu_id,
                parent.name,
                parent.parent_id,
                parent.order_no
            FROM menus parent
            JOIN menu_tree mt ON mt.parent_id = parent.menu_id
        )

        SELECT
        menu_id,
        name,
        parent_id,
        order_no
        FROM menu_tree
        ORDER BY order_no;
    `

    const data = await client.query(sql, [roleId])
    return MenuBuilder(data.rows)
}

const FindMenuById = async (menuId, client = pool) => {
    const sql = `
        SELECT
            * 
        FROM 
            menus
        WHERE
            menu_id = $1
    `

    const data = await client.query(sql, [menuId])
    return data.rows.length > 0 ? data.rows[0] : null
}

const Save = async (request, client = pool) => {
    const sql = `
        INSERT INTO
            menus (name, parent_id, path, order_no)
        VALUES
            ($1, $2, $3, $4)
    `

    await client.query(sql, [request.name, request.parent_id, request.path, request.order_no])
}

const FindAll = async (params, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM 
            menus
        WHERE
            parent_id is null
    `
    const data = await client.query(sql, [])
    return data.rows
}

const FindByParent = async (parent_id, client = pool) => {
    const sql = `
        SELECT 
            *
        FROM
            menus
        WHERE
            parent_id = $1
    `
    const data = await client.query(sql, [parent_id])
    return data.rows
}

const MenuBuilder = (data, parentId = null) => {
    return data
        .filter(item => item.parent_id === parentId)
        .map(item => ({
            ...item,
            children: MenuBuilder(data, item.menu_id)
    }));
} 


module.exports = {
    FindMenusByRoleId,
    FindMenuById,
    Save,
    FindAll,
    FindByParent
}