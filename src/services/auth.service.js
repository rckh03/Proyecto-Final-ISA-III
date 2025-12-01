import prisma from "../lib/prisma.js"
import bcrypt from "bcrypt"

const SALT_ROUNDS = 10;

export const authService = {

  async register({name, email, password}){
    //crear usuario (registro) - password hasheado
    const existing = await prisma.user.findUnique({where: {email}});
    if(existing) throw new Error("Email ya está registrado.");
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: {name, email, password: hash}
    });

    //remover password antes de retornar   
    const {password: _p, ...safe } = user;
    return safe;
    },

  //verificar credenciales y regresar usuario (con password hasheado)
  async validateUser(email, password){
    const user = await prisma.user.findUnique({where: {email}});
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return null;
    const {password: _p, ...safe } = user;
    return safe; 
  },

  //para otros servicios si es necesario
  async findById(id){
    return prisma.user.findUnique({where: {id:Number(id)}});
  }
};