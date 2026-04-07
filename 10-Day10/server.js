import express from 'express'

const app = express()

app.use(express.json())

let users = []


app.get('/api/users', (req, res) => {
  res.json(users)
})

app.post('/api/users', (req, res) => {
  users.push(req.body)
  res.json({ msg: 'added', users })
})

app.put('/api/users/:i', (req, res) => {
  users[req.params.i] = req.body
  res.json({ msg: 'updated', users })
})

app.delete('/api/users/:i', (req, res) => {
  users.splice(req.params.i, 1)
  res.json({ msg: 'deleted', users })
})

app.listen(5500, () => console.log('running 5500'))