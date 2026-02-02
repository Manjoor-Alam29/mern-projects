const express = require("express");
const router = express.Router({mergeParams :true});
const Listing = require("../models/listing.js");
const warpApsync = require("../utils/warpasync.js");
const {isLoggedIn, isOwner, validateListing} =require("../middleware.js");
const listingController = require("../controllers/listings.js")
const multer = require("multer");
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage });
// ------index route-------------- 

router.get("/",warpApsync(listingController.index));

//----------new route -------------
router.get("/new", isLoggedIn , listingController.newForm);

// ------------show route-----------
router.get("/:id", warpApsync(listingController.showListing));

//------------create route-------------

router.post("/",
    isLoggedIn ,
    upload.single("listing[image]"),
     validateListing,
      warpApsync(listingController.createListing));

//----------edit route-----------
router.get("/:id/edit",isLoggedIn,isOwner, warpApsync (listingController.editForm));

//-----------update route-------------
router.put("/:id", isLoggedIn ,isOwner,  upload.single("listing[image]"),
    validateListing ,warpApsync(listingController.updateListing));

//-----------------delete route--------------
router.delete("/:id",isLoggedIn,isOwner, warpApsync(listingController.destroyListing));

module.exports = router;

