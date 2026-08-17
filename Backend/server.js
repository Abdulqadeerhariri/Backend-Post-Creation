// this file is use to run Server on a specific port
require("dotenv").config();
const app = require('./src/app')
const connectDB = require('./src/db/db')


connectDB()

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})