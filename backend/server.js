require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5004;

connectDB()
.then(() => {

  app.listen(PORT, "localhost", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

})
.catch((err)=>{
  console.log("Server startup error:",err);
});
