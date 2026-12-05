import categoryController from "../controllers/category.controller.js";

const categoryRouter = (router, authMiddleware) => {    
    // rota para vários registros
    router.route("/api/categories")
    .all(authMiddleware)
    .post(categoryController.createCategories)
    .get(categoryController.getAllCategories)
    
    router.get('/api/categories/statistics', authMiddleware, categoryController.getCategoriesStatistics);
    
    // rota para um só registro
    router.get("/api/categories/:id", authMiddleware, categoryController.getIdCategory);
    router.put("/api/categories/:id", authMiddleware, categoryController.updateIdCategory)
    router.delete("/api/categories/:id", authMiddleware, categoryController.deleteIdCategory);
};

export default categoryRouter;