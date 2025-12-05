const {getUser}= require('../service/auth');

async function restrictToAuthenticated(req, res, next) {
    console.log(req);
    const userUid = req.cookies?.uId;

    if(!userUid) return res.render("login");
    const user = getUser(userUid);

    if(!user) return res.render("login");

    req.user = user;
    next();
}

module.exports = {
    restrictToAuthenticated
}