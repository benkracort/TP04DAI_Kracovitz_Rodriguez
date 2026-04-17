import express from 'express'
import time from './time.js';

const app = express()

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/hora', (req, res) => {
    res.send(time.horaActual())
})

app.get('/fecha', (req, res) => {
    res.send(time.diaActual() + ", " + time.horaActual())
})

export default app