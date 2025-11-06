/// Securing Web Application [SESSION && COOKIE]

/* Using Session which is created by server and then
session ID sends to the client when login action ha
ppens, and those session ID is stored inside small
database/storage called cookies which is present i
nside client's browser..

Like this we make HTTP stateless protocol as stateful
protocol, where server is storing some unique infor
mation about client, and then server uses those infor
mation to identify the client for subsequent request.

npm i express-session , use as middleware , but create
session on login, after logged in with current c
redential

*/

export const authUsingSession = (req, res, next) => {
  if (req.session.userEmail) {
    next();
  } else {
    res.redirect("/user/login");
  }
};
