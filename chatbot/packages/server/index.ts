import express from "express";
import { createServer } from "http";
import type { Request as Req, Response as Res } from "express";

const app = express();
const server = createServer(app);
const port = process.env.PORT || 3000;
const apiKey = process.env.API_KEY;

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 

server.on("error", (error: Error) => {
  console.error("Server error:", error);
});

app.get("/", (req: Req, res: Res) => {
  res.send("Hello, World!");
}); 
app.get("/api/get-started", (req: Req, res: Res) => {
  res.send({"message": "Starting Now!"});
}); 