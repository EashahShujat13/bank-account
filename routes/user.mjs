import express from 'express';
import verifyToken from '../middleware/VerifyToken.mjs';
import User from '../models/user.mjs';


const router = express.Router();

router.get('/',async(req,res)=>{ 
    const users=await User.find()
     res.send({message:'Data Fetched Successfully',Data:users}) 
    }
)

router.post('/register',async(req,res)=>{ 
    try{ 
        const user=new User(req.body) 
        await user.save() 
    res.send({ message: "User registered successfully!" })
 } catch(e){ 
    res.send({message:e.message}) 
} })

router.post('/login', async (req, res) => {
  try {
    console.log("🔹 Login route hit");
    const { email, password } = req.body;
    console.log("🔹 Email:", email, "Password:", password);

    const user = await User.findOne({ email });
    console.log("🔹 User found:", !!user);

    if (!user) {
      res.status(404).send({ message: 'User Not Found' });
      return;
    }

    const isCorrect = user.comparePassword(password);
    console.log("🔹 Password check result:", isCorrect);

    if (!isCorrect) {
      res.status(401).send({ message: 'Invalid Password' });
      return;
    }

    const token = user.generateToken();
    console.log("🔹 Token generated:", token);
    user.tokens.push(token);
    await user.save();

    res.send({ message: 'User logged in successfully!', token });
  } catch (e) {
    console.error("❌ Error in login:", e);
    res.status(500).send({ message: 'Token error', error: e.message });
  }
});

router.put('/logout',verifyToken,async(req,res)=>{ 
    await User.findByIdAndUpdate(req.userId, { $pull: { tokens: req.tokenToRemove } }) 
    res.send({message:'Logged Out Successfully'}) })
    
export default router;