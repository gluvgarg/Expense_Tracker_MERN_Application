// src/pages/Transactions.jsx

import React, { useEffect, useState } from "react"; 
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import API from "../utils/api";

const Transactions = () => {

  const { user } = useAuth();

  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: ""
  });

  const token = localStorage.getItem("token");

  // FETCH EXPENSES
  const fetchExpenses = async () => {
    try {

      const response = await API.get(
  "/api/expense/",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

      setExpenses(response.data.expenses);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ADD EXPENSE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post(
  "/api/expense/add",
  formData,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

      setFormData({
        title: "",
        amount: "",
        category: ""
      });

      fetchExpenses();

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE EXPENSE
  const handleDelete = async (id) => {

    try {

      await API.delete(
  `/api/expense/${id}`,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

      fetchExpenses();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <> 
     <Header/>
    <div className="min-h-screen bg-[#f4f8f7] p-10">

      

      {/* TOP SECTION */}

      <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl p-10 text-white shadow-lg">

        <p className="text-lg">Manage Your Expenses 💸</p>

        <h1 className="text-5xl font-bold mt-3">
          {user?.username}
        </h1>

        <p className="mt-4 text-lg">
          Add and track all your financial transactions easily.
        </p>

      </div>

      {/* FORM */}

      <div className="bg-white rounded-3xl p-8 shadow-md mt-10">

        <h1 className="text-3xl font-bold mb-6">
          Add Transaction
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-5"
        >

          <input
            type="text"
            placeholder="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="border p-4 rounded-xl outline-none"
          />

          <input
            type="number"
            placeholder="Amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="border p-4 rounded-xl outline-none"
          />

          <input
            type="text"
            placeholder="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="border p-4 rounded-xl outline-none"
          />

          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold"
          >
            Add
          </button>

        </form>

      </div>

      {/* TRANSACTIONS */}

      <div className="bg-white rounded-3xl p-8 shadow-md mt-10">

        <h1 className="text-3xl font-bold mb-8">
          Recent Transactions
        </h1>

        <div className="space-y-5">

          {
            expenses.map((expense) => (

              <div
                key={expense._id}
                className="flex justify-between items-center bg-[#f4f8f7] p-5 rounded-2xl"
              >

                <div>

                  <h1 className="text-xl font-semibold">
                    {expense.title}
                  </h1>

                  <p className="text-gray-500">
                    {expense.category}
                  </p>

                </div>

                <div className="flex items-center gap-6">

                  <h1 className="text-2xl font-bold text-emerald-600">
                    ₹{expense.amount}
                  </h1>

                  <button
                    onClick={() => handleDelete(expense._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>
    </>
  );
};

export default Transactions;