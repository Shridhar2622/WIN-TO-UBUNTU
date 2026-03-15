const express = require("express");
const dotenv = require("dotenv");
const http = require("http");
const cors=require("cors");
const cookie=require("cookie-parser")
const { Server } = require("socket.io");

const db = require("./config/db");
const authRoutes = require("./routes/userAuth");
const socketHandler = require("./socket/socket");
const userRoutes=require("./routes/userRoutes");

dotenv.config();

const app = express();
//setting cors
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use(express.urlencoded({extended: true}))
app.use(cookie())

app.use(express.json());

// connect database
db();

// API routes
app.use("/chat/api", authRoutes);
app.use("/chat/api/user",userRoutes)

// create http server
const server = http.createServer(app);

// create socket server
const io = new Server(server, {
  cors: { origin: "http://localhost:5173" }
});

// plug socket logic
socketHandler(io);   // 👈 we will build this later

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
