const express = require("express");
const router = require("./routes")
const app = express();
app.use(express.json());
const authRoute = require("./route/auth.js")

app.use("/route",router);

app.use("/blog",authRoute);
const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`connected to server http://localhost:${PORT}`);
}
)




