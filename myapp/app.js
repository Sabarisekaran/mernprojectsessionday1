const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/name', (req, res) => {
  res.send('SABARISEKARAN MU')
})
app.get('/RegNo', (req, res) => {
  res.send('23ai053')
})
app.get('/Age', (req, res) => {
  res.send('20')
})
app.get('/dept', (req, res) => {
  res.send(' Ai&ds')
})
app.get('/color', (req, res) => {
  res.send('blue')  
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})