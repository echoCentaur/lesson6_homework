const mysql = require('mysql2')

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '0000',
    database: 'product_db'
})

connection.connect((err) => {
    if (err) {
        console.error('Ошибка подключения:', err.stack)
        return
    }
    console.log('База данных подключена!')
})

module.exports = connection