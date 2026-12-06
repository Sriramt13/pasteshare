export const errorHandler = (err, req, res, next) => {
    console.error("Application error:", err.message);

    if (res.headersSent) {
        return next(err);
    }

    // Invalid JSON
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON request body",
        });
    }

    // Request body too large
    if (err.type === "entity.too.large") {
        return res.status(413).json({
            error: "Request body is too large",
        });
    }

    // Internal server error
    return res.status(500).json({
        error: "Internal server error",
    });
};