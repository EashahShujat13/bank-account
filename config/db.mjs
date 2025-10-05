import { MONGO_URL } from "./environment.mjs";
import mongoose from "mongoose";


mongoose.connect(MONGO_URL)

export default mongoose;