const User = require("../models/user.js");

module.exports.renderSignupform = (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signup = async(req,res)=>{
    try{
        let {username, email, password} = req.body;
    const newUser = new User({email,username}); 
  const registeredUser = await User.register(newUser,password);
  console.log(registeredUser);
  req.login(registeredUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","welcome to wanderly"); 
     const redirectUrl = req.session.redirectUrl || "/listings";
     delete req.session.redirectUrl; // optional: clear it after use
    res.redirect(redirectUrl);
  
  });
  
}
catch(e){
   req.flash("error",e.message);
   res.redirect("/signup");
}
};

module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login=  async(req,res)=>{
req.flash("success","Welcome back to Wanderly");
let redirectUrl = res.locals.redirectUrl;
res.redirect(req.session.redirectUrl || "/listings"); // add fallback to /listings
};

module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");
    }
);
};