

const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()

app.use(cors())
app.use(bodyParser.json())

let data = []

app.post('/collecte', (req, res) => {

const newData = {
    age: req.body.age,
    sexe: req.body.sexe,
    temps_semaine: req.body.temps_semaine,
    temps_weekend: req.body.temps_weekend,
    programme: req.body.programme,
    sommeil: req.body.sommeil,
    sport: req.body.sport
}

 data.push(newData)

 res.json({message: "Donnée enregistrée"})

})

app.get('/data', (req, res) => {

res.json(data)

})
app.get('/stats', (req,res)=>{

const total = data.length

const moyenne = data.reduce((acc,val)=>acc+Number(val.temps_semaine),0)/total

res.json({
    total,
    moyenne
})

})

app.listen(3000, ()=>{
    console.log("Server running on port 3000")
})