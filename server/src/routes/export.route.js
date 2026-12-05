import { ExportData } from '../controllers/export.controller.js'

const exportRouter = (router, authMiddleware) => {
   router.get('/api/reports/export', authMiddleware, ExportData);
};

export default exportRouter;