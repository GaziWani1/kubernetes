import express from 'express'

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send("Hello from node.js app running in kubernetes!");
})

app.listen(PORT, () => {
    console.log('App is running');
})