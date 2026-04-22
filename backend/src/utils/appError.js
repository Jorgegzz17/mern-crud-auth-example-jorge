class AppError extends Error {
    constructor(messaNge, statusCode) {
        super(messange);
        this.statusCode = statusCode;
        this.isOperational = true;
}
};

export default AppError;