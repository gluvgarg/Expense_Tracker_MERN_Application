import mongoose from "mongoose";

const expenseSchema = mongoose.Schema({
  title : {
    type : String,
    required : true,
  },
  amount : {
    type : Number,
    required : true
  },
  category : {
    type : String,
    required : true
  },
  user : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "users"
  },
},{timestamps : true});

const expenseModel = mongoose.model("expenses",expenseSchema);

export default expenseModel;