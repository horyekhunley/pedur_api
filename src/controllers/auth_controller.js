import { prisma } from "../config/db.js"
import bcrypt from 'bcryptjs';

const register = async(req, res) => {
    const body = req.body
    const { name, email, password } = body;
    
    // registration logic here

    // check if user already exists, hash password, save user to DB, etc.
    const userExists = await prisma.user.findUnique({
        where: { email: email },
    })
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt)
    // save user to DB
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
    })
    return res.status(201).json({ 
        status: 'success',
        data: {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        }
     });
}

export { register };