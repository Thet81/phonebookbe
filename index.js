// index.js

const express = require('express')
const app = express ()
const cors = require('cors')
app.use(express.static('dist'))
app.use(cors())
app.use(express.json())

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get('/api/persons', (request, response)=> {
	response.json(persons)
})

app.get('/api/persons/:id',(request, response)=> {
  const id = request.params.id
  
  const person = persons.find(p => p.id === id)
  if (!person) {
    return response.status(404).end()
  }

  response.json(person)
})

app.delete('/api/persons/:id', (request, response)=> {
  const id = request.params.id

  const person = persons.find(p => p.id == id)
  if (!person) {
    return response.status(404).json({
      error : `Person with id ${id} does not exist!`
    }).end()
  }

  persons = persons.filter(p => p.id !== id)
  response.status(204).end()
})

app.post('/api/persons/',(request, response)=> {
  const {name , number} = request.body

  if (!name || !number) {
    return response.status(400)
  }

  const person = {
    name : name,
    number : number,
    id : generateID()
  }

  persons = persons.concat(person)
  response.json(person)
})

const generateID = ()=> {
  const maxID = persons.length > 0
    ? Math.max(...persons.map(p => p.id))
    : 0
  return String(maxID + 1)
}
let PORT = 3000
app.listen(PORT, ()=> {
  console.log('Server is running on ', PORT)
})