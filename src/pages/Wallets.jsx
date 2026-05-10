function Wallets() {
  const wallets = [
    { id: 1, name: "M-Pesa", balance: 15000 },
    { id: 2, name: "Bank Account", balance: 42000 },
    { id: 3, name: "Cash", balance: 3000 },
  ];

  return (
    <div>
      <h1>Wallets</h1>

      {wallets.map((wallet) => (
        <div key={wallet.id} className="card">
          <h3>{wallet.name}</h3>
          <p>KES {wallet.balance}</p>
        </div>
      ))}
    </div>
  );
}

export default Wallets;