const Listing = require("../models/listing.js");

module.exports.index = async (req ,res)=>{
  const alllisting  =  await Listing.find({});
  res.render("listing/index.ejs",{alllisting});
};



module.exports.newForm = (req ,res)=>{
    res.render("listing/new.ejs");
};



module.exports.showListing = async (req , res)=>{
        let {id} =req.params;
        const listing = await Listing.findById(id)
        .populate({path :"reviews", populate:{path : "author"}})
        .populate("owner");
        if(!listing){
             req.flash("error","Listing you requested for does not exits!");
            return res.redirect("/listings");
        };
        // console.log(listing);
        res.render("listing/show.ejs",{listing});
};


module.exports.createListing = async (req ,res , next)=>{
    // console.log(req.file);
    let url = req.file.path;
    let filename = req.file.filename;
    // console.log(url , "..", filename);
   const newListing = new  Listing(req.body.listing);
    newListing.owner =req.user._id;
    newListing.image = {url ,filename};
   await newListing.save();
   req.flash("success","New Listing created successfully!")
   res.redirect("/listings");
};



module.exports.editForm = async (req ,res) =>{
       let {id} =req.params;
        const listing = await Listing.findById(id);
            if(!listing){
             req.flash("error","Listing you requested for does not exits!")
             return res.redirect("/listings");
         }
    res.render("listing/edit.ejs", {listing});
};




module.exports.updateListing = async(req , res)=>{

    let {id} =req.params;
      let listing = await Listing.findByIdAndUpdate(id ,{...req.body.listing});
  
    // let listing  = await Listing.findByIdAndUpdate( id ,{
    //                 title: req.body.listing.title,
    //                  description: req.body.listing.description,
    //                 price: req.body.listing.price,
    //                 location: req.body.listing.location,
    //                  country: req.body.listing.country,

    //             //  Update nested image object
    //                          image: {
    //                                     url: req.body.listing.image,
    //                                     // filename : req.file.filename,
    //                                 }});
  if( typeof req.file !== "undefined"){
        let url = req.file.path;
         let filename = req.file.filename;
        //  console.log(req.file);
         listing.image ={ url , filename};
         await listing.save();
  };

    req.flash("success","Listing updated successfully!")
    res.redirect(`/listings/${id}`);
};


module.exports.destroyListing = async(req , res)=>{
    let {id} =req.params;
   let deletedlisting = await Listing.findByIdAndDelete(id);
   console.log(deletedlisting);
    req.flash("success","Listing deleted successfully!")
   res.redirect("/listings");
};