import mongoose from "mongoose";

const ProductSchema=mongoose.Schema({
     Title:{
        type:String,
        require:true
     },

     Description:{
        type:String,
        require:true
     },
     Category:{
         type : mongoose.Schema.ObjectId,
         ref : 'category'
     },
     Rating:{
      type:String,
      require:true
   },

     Brand:{
        type:String,
        require:true
     },

     RegularPrice:{
        type:String,
        require:true
     },

     DiscountPrice:{
        type:String,
        require:true
     },

     Image:{
        type:[]
     }


})


const productModel=mongoose.model("product",ProductSchema);

export default productModel;