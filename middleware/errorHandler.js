class ErrorHandler {
  handle = (error, req, res, next) => {
    const status = error.status || 500;
    const message = status === 500 ? "Internal Server Error" : error.message;

    if (status === 500) {
      console.error(error);
    }

    res.status(status).json({ error: message });
  };
}

module.exports = ErrorHandler;