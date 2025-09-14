const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: String, // Optional: only needed if you are managing image files as well
    url: {
      type: String,
      default: "https://plus.unsplash.com/premium_photo-1691675471605-e52d9151406d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      set: (v) => {
        // Check if the provided image URL is empty or null and set the default value if true
        return v && v.trim() !== "" ? v : "https://plus.unsplash.com/premium_photo-1691675471605-e52d9151406d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      },
    },
  },
  price: Number,
  location: String,
  country: String,
  reviews:[
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    }
  ],
  owner:{
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  category: {
    type: String,
    enum: ["mountains", "arctic", "farms", "deserts"]
  }
});

listingSchema.post("findOneAndDelete",async (listing)=>{
  if(listing){
  await Review.deleteMany({reviews: {$in: listing.reviews}});
  }
});
const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
