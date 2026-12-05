import { deleteIdUser, loginUser, registerUser, updateUser } from "../controllers/auth.controller.js";

const authRouter = (router, authMiddleware) => {
   router.post("/api/auth/register", registerUser);
   router.post("/api/auth/login", loginUser);
   router.get("/api/auth/profile", authMiddleware, (req, res) => {
      console.log('[GET] /profile');
      
      if (!req.user) {
         return res.status(404).send("Perfil de usuário não encontrado!");
      }
      return res.status(200).json({user: req.user});
   });
   
   router.put("/api/auth/profile", authMiddleware, updateUser);
   router.delete("/api/auth/profile", authMiddleware, deleteIdUser);
};


export default authRouter; 