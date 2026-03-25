const express = require("express");
const sequelize = require("./config/database");
const cors = require("cors");

const notesRouter = require("./routes/notesRoute"); 

const app = express();
const Notes = require("./schema/notes");

app.use(cors({
  origin: ['http://localhost', 'http://localhost:5173', 'http://127.0.0.1:5500','http://127.0.0.1:5501'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true 
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});


app.use("/api/v1/Notes", notesRouter); 

const port = process.env.PORT || 3000;
sequelize.sync().then(() => {
  console.log("Database synced");
  app.listen(port, () => console.log(`Server running on port ${port}`));
});