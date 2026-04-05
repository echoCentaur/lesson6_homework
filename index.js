const express = require('express')
const connection = require('./db')

const app = express()
const port = 3333

app.use(express.json())

app.get('/products', (req, res) => {
    connection.query('SELECT * FROM products', (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Ошибка получения продуктов' })
        }
        res.json(results)
    })
})

app.post('/products', (req, res) => {
    const { name, price } = req.body

    if (!name || !price) {
        return res.status(400).json({ message: 'Укажите name и price' })
    }

    connection.query(
        'INSERT INTO products (name, price) VALUES (?, ?)',
        [name, price],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: 'Ошибка добавления продукта' })
            }
            res.status(201).json({ message: 'Продукт добавлен!' })
        }
    )
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
})

app.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`)
})