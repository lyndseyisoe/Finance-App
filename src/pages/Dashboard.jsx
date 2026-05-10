import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";

function Dashboard() {
  return (
    <div className="container">
      <Sidebar />

      <main className="main-content">
        <div className="cards">
          <SummaryCard title="Balance" amount="25,000" />
          <SummaryCard title="Income" amount="25,000" />
          <SummaryCard title="Expenditure" amount="25,000" />
        </div>

        <div className="transactions">
          <h2>Transactions</h2>

          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Category</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>20,000</td>
                <td>Food Shopping</td>
                <td>Food</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;