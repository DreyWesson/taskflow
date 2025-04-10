function fakeAuthMiddleware(req, res, next) {
    req.user = {
        id: "fake-user-id",
        email: "fakeuser@example.com",
        role: "admin",
    };
    next();
}

module.exports = fakeAuthMiddleware;
