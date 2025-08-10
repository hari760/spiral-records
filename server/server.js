import express from "express"
import cors from "cors"
import { productsRouter } from "./routes/products.js"


console.log("ubrrububr")
const corsOptions = {
    origin:["http://localhost:5173"]
}

const app = express()
app.use(cors(corsOptions))
const PORT = 5000

app.use('/api/products', productsRouter)
 
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (err) => {
  console.error('Failed to start server:', err)
}) 

