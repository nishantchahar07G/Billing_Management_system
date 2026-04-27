class ApiResponse {
  static success(data, message = "Success", statusCode = 200) {
    return { statusCode, success: true, message, data };
  }
  static error(message, statusCode = 500) {
    throw new AppError(message, statusCode);
  }
}

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
module.exports = { ApiResponse, AppError };