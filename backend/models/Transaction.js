const mongoose = require("mongoose");
const transactionSchema = new mongoose.Schema({
	bookId:{
		type:mongoose.Schema.Types.ObjectId,
		ref:"Book"
	},
	username:{
		type:String,
		required:true
	},
	type:{
		type:String,
		required:true
	},
	date:{
		type:Date,
		default:Date.now
	}
});
module.exports=mongoose.model("Transaction", transactionSchema);

		
	
	
