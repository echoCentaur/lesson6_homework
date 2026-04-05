const connection = require('./db')

const createTable = `
    CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL
    )
`

connection.query(createTable, (err) => {
    if (err) {
        console.error('Ошибка создания таблицы:', err.stack)
        return
    }
    console.log('Таблица products создана!')
    connection.end()
})