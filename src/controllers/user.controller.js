import { userService } from "../services/user.service.js";

export const userController = {
  async getUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getUser(req, res){
    try{
      const {id} = req.params;
      const user = await userService.getUserById(id);

      if (!user) return res.status(404).json({error: "Usuario no encontrado"});
      
      res.json(user);
    }catch (error){
      res.status(500).json({error: error.message});
    }
  },

  async createUser(req, res) {
    try {
      const { name, email, password } = req.body;
      const newUser = await userService.createUser({ name, email, password });
      res.status(201).json(newUser);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async updateUser(req, res){
    try{
      const {id} = req.params;
      const {name, email} = req.body;

      const update = await userService.updateUser(id, {name,email});
      res.json(update);
    }catch (error){
      res.status(500).json({error: error.message});
    }
  },

  async deleteUser(req, res){
    try{
      const {id} = req.params;

      await userService.deleteUser(id);
      res.json({message: "Usuario eliminado correctamente."});
    }catch (error){
      res.status(500).json({error: error.message});
    }
  }
};
