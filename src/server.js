import app from "./app.js";
const port = 3000

app.get('/', (req, res) => res.send('Hello World!'))

app.listen(port, () => console.log(`Hello from http://localhost:${port}`))
