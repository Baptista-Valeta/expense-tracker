import transactionController from "../controllers/transaction.controller.js";

const transactionRouter = (router, authMiddleware) => {
   router.route("/api/transactions")
   .all(authMiddleware)
   .post(transactionController.createTransaction)
   .get(transactionController.getAllTransaction)
   
   router.route("/api/transactions/:id")
      .all(authMiddleware)
      .get(transactionController.getIdTransaction)
      .put(transactionController.updateTransaction)
      .delete(transactionController.deleteTransaction)
   
};

export default transactionRouter;