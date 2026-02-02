const Listing =require("./models/listing");
const review = require("./models/review.js");
const expressError = require("./utils/expressError.js");
const {listingSchema , reviewSchema } = require("./schema.js");


module.exports.isLoggedIn =(req ,res ,next)=>{
    if(!req.isAuthenticated()){
        console.log(req.orignalUrl);
        req.session.redirectUrl = req.originalUrl;

        req.flash("error","You need to login first!");
        return res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl= (req , res, next)=>{
    if (req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async(req, res , next)=>{
    let {id} =req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error", "you are not the owner of this post")
       return res.redirect(`/listings/${id}`);
    }
    next();
}
module.exports.isReviewAuthor = async(req, res , next)=>{
    let {id, reviewId} =req.params;
    let reviews = await review.findById(reviewId);
    if (!reviews.author.equals(res.locals.currUser._id)){
        req.flash("error", "you are not the owner of this review")
       return res.redirect(`/listings/${id}`);
    }
    next();
}


//=====validating edit page form==========
module.exports.validateListing =(req ,res ,next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new expressError(400 , errMsg  );
    }else{
        next();
    }
};


//-=========validating review page form========
module.exports.validateReview =(req ,res ,next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new expressError(400 , errMsg  );
    }else{
    next();
    };
};