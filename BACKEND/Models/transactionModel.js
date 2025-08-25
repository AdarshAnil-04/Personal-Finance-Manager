
//const moment= require('moment');
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    userid: {
  
    type:String,
    required: true,
  },
    amount: {
      type: Number,
      required: [true, "amount is required"],
      //min: 0,
    },
    type: {
      type: String,
      //enum: ['credit', 'debit'], // credit = income, debit = expense
      required: [true, "type is required"],
    },
    category: {
      type: String,
      required: [true, "category is required"],
    },
    refrence: {
      type: String,
    },
    description: {
      type: String,
      required: [true, "desc is required"],
    },
    date: {
      type: Date,
      required: [true, "date is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("transactionModel", transactionSchema);
