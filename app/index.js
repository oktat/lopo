import express from 'express'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors())
app.post('/', (req, res) => {
  console.log(req.ip, req.body)

})

app.listen(8000, () => {
  console.log('Server running on port 8000')
})

