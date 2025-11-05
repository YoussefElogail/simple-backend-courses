const allowedTo = (...roles) => {
  //   console.log("roles", roles);
  return (req, res, next) => {
    // const isAllowed = roles.some((role) => role === req.currentUser.role);
    if (roles.includes(req.currentUser.role)) {
      next();
    } else {
      res.status(401).json("you are not allowed");
    }
  };
};

module.exports = allowedTo;
