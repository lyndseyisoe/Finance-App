import { useState, useEffect } from "react";

function Transactions() {
  // Load from localStorage OR fallback data
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [
          {
            id: 1,
            title: "Groceries",
            category: "Food",
            amount: -2500,
            date: "May 7, 2026",
          },
          {
            id: 2,
            title: "Salary",
            category: "Income",
            amount: 45000,
            date: "May 6, 2026",
          },
        ];
  });

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add transaction
  function handleSubmit(e) {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      title,
      category,
      amount: Number(amount),
      date: new Date().toLocaleDateString(),
    };

    setTransactions([newTransaction, ...transactions]);

    setTitle("");
    setCategory("");
    setAmount("");
  }

  // Delete transaction
  function deleteTransaction(id) {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  }

  // Calculations
  const balance = transactions.reduce(
    (total, t) => total + t.amount,
    0
  );

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((total, t) => total + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((total, t) => total + t.amount, 0);

  return (
    <div>
      <h1>Finance Dashboard</h1>

      {/* Summary */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Balance</h3>
          <p>KES {balance.toLocaleString()}</p>
        </div>

        <div className="summary-card income-card">
          <h3>Total Income</h3>
          <p>KES {income.toLocaleString()}</p>
        </div>

        <div className="summary-card expense-card">
          <h3>Total Expenses</h3>
          <p>KES {Math.abs(expenses).toLocaleString()}</p>
        </div>
      </div>

      {/* Form */}
      <form className="transaction-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount (use - for expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <button type="submit">Add Transaction</button>
      </form>

      {/* Transactions list */}
      <div className="transactions-list">
        {transactions.map((t) => (
          <div key={t.id} className="transaction-item">
            <div>
              <h3>{t.title}</h3>
              <p>{t.category}</p>
              <small>{t.date}</small>
            </div>

            <div className="transaction-actions">
              <div
                className={
                  t.amount > 0 ? "amount income" : "amount expense"
                }
              >
                KES {t.amount.toLocaleString()}
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteTransaction(t.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Transactions;