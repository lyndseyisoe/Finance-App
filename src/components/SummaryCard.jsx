function SummaryCard({ title, amount }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>KES {amount}</p>
    </div>
  );
}

export default SummaryCard;