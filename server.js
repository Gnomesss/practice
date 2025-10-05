const express = require('express');
const app = express();
require("dotenv").config();
const port = process.env.PORT;


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}` );
});

app.get("/", (req, res) =>{
    res.send(`Marc Tucay Pala eut222! ${port}`);
});
app.get("/hello", (req, res) =>{
    res.send(`Marc Tucay Pala eut!2 `);

});