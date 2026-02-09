const express = require("express");
const router = require("./routes")
const app = express();
app.use(express.json());
const authRoute = require("./route/auth.js")
const postRoute = require("./route/post.js")

// app.use("/route",router);

app.use("/blog",authRoute);
app.use("/blog",postRoute);
const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`connected to server http://localhost:${PORT}`);
}
)




