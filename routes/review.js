const express = require("express");
const router = express.Router({mergeParams :true});
const Listing = require("../models/listing.js");
const warpApsync = require("../utils/warpasync.js");
const review = require("../models/review.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js")
//===========reviews and post route==========
router.post("/",isLoggedIn,validateReview, warpApsync(reviewController.createReview));

//=========Delete reviews=======
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, warpApsync(reviewController.destroyReview));

module.exports = router;