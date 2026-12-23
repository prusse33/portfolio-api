// Express recognizes an error handler by its 4 arguments
module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    error: status === 500 ? 'Internal Server Error' : err.message,
  });
};
