import express from 'express';
import db from './config/db.mjs';
import router from './routes/index.mjs';

const app = express();
db.connection.once('open', () => console.log("connected to MongoDB")).on("error", (err) => console.log("error connecting db ", err))


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
app.use(express.json())
app.get("/", (req, res) => {
  res.send("🚀 API is running on Vercel product post without img");
  
});
app.use("/",router)

export default app;