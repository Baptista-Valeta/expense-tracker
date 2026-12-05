import { Router } from "express";

import { authMiddeware } from "../middlewares/auth.middleware.js";
import authRouter from "./auth.route.js";
import reportRouter from "./report.route.js";
import categoryRouter from "./category.route.js";
import transactionRouter from "./transaction.route.js";
import exportRouter from "./export.route.js";

const router = Router();

router.get("/api/", (req, res) => {
    console.log("[GET] /api/");
    res.json({
        status: "online",
        name_server: "Expense-Tracker",
        server: "Nodejs + Express",
        database: "MongoDB Local"
    });
})

authRouter(router, authMiddeware);
reportRouter(router, authMiddeware);
categoryRouter(router, authMiddeware);
transactionRouter(router, authMiddeware);
exportRouter(router, authMiddeware);


export default router;