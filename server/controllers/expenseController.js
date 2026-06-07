import expenses from '../models/expenseModel.js'

//create a expense

const createExpense = async (req, res)=>{
  try {const {name, amount, category, date, description, }= req.body
  const expense = await expenses.create({name, amount, category, date, description, user: req.user.id})
  res.send(expense)
}
catch(err) {
 res.status(500).send(err.message)
}
}

// getting all expense using find()

const findAllExpenses = async (req, res)=>{
  try {
    const allExpenses = await expenses.find({user: req.user.id})
    res.send(allExpenses);
  }
  catch {
    res.status(500).send('cant fetch data');
  }
}

// updating a expense using findOneAndUpdate using the id of the expense

const updateExpense = async (req, res)=>{
  try {
    const {name, amount, category, date, description, user}= req.body
    const updatedExpense = await expenses.findOneAndUpdate({_id: req.params.id, user: req.user.id
    }, {name, amount, category, date, description, user}, {returnDocument: 'after'});
    res.send(updatedExpense)
  }
  catch(err) {
    res.status(500).send(err.message)
  }
}

//deleting expense using findOneAndDelete

const deleteExpense = async (req, res)=>{
  try {
    
    const deletedExpense = await expenses.findOneAndDelete({_id: req.params.id, user: req.user.id});
    res.send(deletedExpense)
  }
  catch {
    res.status(500).send('error deleting expense')
  }
}

export default { createExpense, findAllExpenses, updateExpense, deleteExpense}