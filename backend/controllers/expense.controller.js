import expenseModel from "../models/expense.model.js";


//add a new transaction
export async function addExpense(req,res){
  try{
    const {title,amount,category} = req.body;
    
    const expense = await expenseModel.create({
      title,
      amount,
      category,
      user : req.user.id
    })

    res.status(201).json({
      message : "transaction successfully entered!!",
      expense
    });
  }catch(error){
    res.status(500).json({
      message : error.message
    });
  };
};

//get all transactions of the user
export async function getExpenses(req,res){
  try{
    const expenses = await expenseModel.find({
      user : req.user.id
    })

    res.status(200).json({
      message : "transactions are found successfully",
      expenses
    })
  }catch(error){
    res.status(500).json({
      message : error.message
    });
  };
};


//delete expense
export async function deleteExpense(req,res){
  try{ 
    await expenseModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message : "Expense deleted"
    });
  }catch(error){
    res.status(500).json({
      message : error.message
    });
  };
};



