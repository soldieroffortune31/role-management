CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password TEXT NOT NULL
);

CREATE TABLE roles (
    role_id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE user_roles (
    userroles_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    role_id INT NOT NULL,
    CONSTRAINT fk_user
        FOREIGN KEY (user_id) 
        REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_role
        FOREIGN KEY (role_id) 
        REFERENCES roles(role_id)
        ON DELETE CASCADE,
    CONSTRAINT unique_user_role UNIQUE (user_id, role_id)
);

CREATE TABLE menus (
    menu_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    parent_id INT NULL,
    path VARCHAR(255) NULL,
    order_no INT NOT NULL,
    CONSTRAINT fk_parent_menu
        FOREIGN KEY (parent_id)
        REFERENCES menus(menu_id)
        ON DELETE CASCADE
);

CREATE TABLE role_menus (
    rolemenu_id SERIAL PRIMARY KEY,
    role_id INT NOT NULL,
    menu_id INT NOT NULL,
    CONSTRAINT fk_role_menus_role
        FOREIGN KEY (role_id)
        REFERENCES roles(role_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_role_menus_menu
        FOREIGN KEY (menu_id)
        REFERENCES menus(menu_id)
        ON DELETE CASCADE,
    CONSTRAINT unique_role_menu UNIQUE (role_id, menu_id)
);