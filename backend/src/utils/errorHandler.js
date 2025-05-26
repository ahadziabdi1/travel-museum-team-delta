const errorHandler = (ctrlFunction) => async (req, res, next) => {
  let message = 'Internal Server Error';
  let status = 500;

  try {
    return await ctrlFunction(req, res, next);
  } catch (error) {
    switch (error.name) {
      case 'SequelizeValidationError':
        message = 'Validation Error';
        status = 400;
        break;
      case 'SequelizeUniqueConstraintError':
        message = 'Duplicate Entry';
        status = 400;
        break;
        
      case 'NotFoundError':
        message = error.message;
        status = 404;
        break;
      case 'NotLoggedIn':
      case 'Unauthorized':
        message = error.message;
        status = 401;
        break;
      case 'ForbiddenError':
        message = error.message;
        status = error.status || 403;
        break;
      default:
        message = error.message || message;
        break;
    }

    res.status(status).json({
      error: true,
      message
    });
  }
};

export default errorHandler;