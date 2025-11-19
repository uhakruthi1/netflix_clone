import  express from "express"
import bodyParser from "body-parser"
import {profile} from "../models/profile.js"

const router = express.Router()
const jsonparser = bodyParser.json()


router.post('/profilepage',jsonparser, async (req,res)=>{
    console.log("profile page listeninig")
    const { email , profilename} = req.body;
    if (!profilename || !email ){
        res.json({"messsage":"enter details correctly"});
    }
    console.log(email)
    console.log(profilename)
    await profile.create({email,profilename});
    return res.json({"message":"successfull"})

})
router.get('/profilepage',async (req,res)=>{
    console.log("listening get from profilepage")
    try{
        const email=req.query.email;

        const profiles = await profile.find({email})
        if (profiles.length==0){
            return res.json({"message":"no profiles at this time"})
        }
        return res.json(
            {"messahe" : "yes",
            "profiles":profiles.map((p)=>p.profilename),
            }
        )
    }catch(err){
        return err
    }

})
export default router;