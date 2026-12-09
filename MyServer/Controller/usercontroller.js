import userModel from "../Modules/User.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'all field are required', success: false });
        }

        const user = await userModel.findOne({ email });
        if (user) {
            return res.status(401).json({ message: 'email already exists', success: false })
        }

        const salt = await bcrypt.genSalt(10);
        console.log(salt)
        const hashedpassword = bcrypt.hashSync(password, salt)


        const response = await userModel.create({
            name: name,
            email: email,
            password: hashedpassword
        })

        res.status(200).json({ message: "user added successfully", success: true, data: response })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server is down !", success: false })

    }

}



const login = async (req, res) => {
    try {

        const { email, password, } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'All field are required', success: false });


        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'user not found', success: false })
        }

        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.status(401).json({ message: 'password is not match', success: false })
        }
        const payload = {
            id: user._id,
            email: user.email
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '30d' })


        return res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 30 * 24 * 60 * 60 * 1000
        }).status(200).json({ message: 'login successfully', success: true, data: user })


    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

const getUser = async (req, res) => {
    try {
        const { email, id } = req.user;
        const user = await userModel.findById(id).select('-password');
        return res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server is down !", success: false })
    }
}

async function userLogout(req, res) {
    try {
        const tokenOption = {
            httpOnly: true,
            secure: true,
            sameSite: 'None'
        }
        res.clearCookie("token", tokenOption);
        res.json({
            message: "Logged out successfully",
            error: false,
            success: true,
            data: []
        })
    } catch (error) {
        res.json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export { signup, login, getUser, userLogout }