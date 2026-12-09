import jwt from 'jsonwebtoken'

export const authMiddleware = (req,res,next)=>{
    try {
        const token = req?.cookies?.token;
        if(!token){
           return res.status(404).json({message : "Please login first !",success : false});
        }

        jwt.verify(token,process.env.JWT_SECRET_KEY,function(error,decoded){
            if(error){
                console.log(error)
               return res.status(401).json({message : "Token expired, Please Login Again !",success : false});
            }
            req.user = decoded;
        })
        next();
    } catch (error) {
        console.log(error)
        return res.status(500).json({message : "Server is down !",success:false})
    }
}