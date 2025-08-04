const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.get("/users", async(req, res) => {
    try {

        res.json({
            name: "Ashish Kumar"
        })
    } catch (err) {
        console.log(err);
    }
})
app.listen(8090, () => {
    console.log("app is listening to port 8090")
});