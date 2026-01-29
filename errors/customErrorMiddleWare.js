class CustomError extends Error {
  constructor(message, statusCode = 404) {
    super(message);

    this.statusCode = statusCode;
    this.name = "customError";
  }
}

function customErrorMiddleWare(err, req, res, next) {
  res.status(err.statusCode || 500).send(err.message);
}

module.exports = { CustomError, customErrorMiddleWare };
