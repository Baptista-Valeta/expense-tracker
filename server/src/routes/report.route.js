import { getChartDataCategory, getChartDataMounthly, getIncomeCategories, report, reportAverage, reportComparisonIncome } from "../controllers/report.controller.js";

const reportRouter = (router, authMiddleware) => { 
   router.get("/api/reports/summary", authMiddleware, report);
   router.get("/api/reports/chart-data-category", authMiddleware, getChartDataCategory);
   router.get("/api/reports/chart-data-mounthly", authMiddleware, getChartDataMounthly);
   router.get("/api/reports/category-income", authMiddleware, getIncomeCategories);
   router.get('/api/reports/average', authMiddleware, reportAverage);
   router.get('/api/reports/comparison-income', authMiddleware, reportComparisonIncome);
};

export default reportRouter;