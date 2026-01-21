class AppError extends Error {
  public statusCode: number;
  public errorMessage: string;

  constructor(statusCode: number, errorMessage: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.errorMessage = errorMessage;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default AppError;
