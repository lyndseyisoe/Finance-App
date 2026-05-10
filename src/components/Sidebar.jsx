import {
  FaHome,
  FaWallet,
  FaList,
  FaUser,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Finance App</h2>

      <ul>
        <li>
          <Link to="/">
            <FaHome /> Home
          </Link>
        </li>

        <li>
          <Link to="/wallets">
            <FaWallet /> Wallets
          </Link>
        </li>

        <li>
          <Link to="/categories">
            <FaList /> Categories
          </Link>
        </li>

        <li>
          <Link to="/transactions">
            <FaList /> Transactions
          </Link>
        </li>

        <li>
          <Link to="/profile">
            <FaUser /> Profile
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;