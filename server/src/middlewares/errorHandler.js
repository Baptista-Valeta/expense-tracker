const errorHandler = (err, req, res, next) => {
   const statusCode = err.statusCode || 500;

   console.error(`Erro: ${statusCode === 500? 'Erro interno do servidor': err.message}`);

   return res.status(statusCode).json({
      sucess: false,
      message: statusCode === 500?
         "Erro interno do servidor":
         err.message
   });
};

export default errorHandler;