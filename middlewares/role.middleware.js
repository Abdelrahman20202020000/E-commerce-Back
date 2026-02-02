exports.authorize=(...allowedRoles)=>{
    return(req,res,next)=>{
        if(!allowedRoles.includes(req.user.role)){
            return res.json('Sorry you are not an admin');
        }
        next();
    }
}