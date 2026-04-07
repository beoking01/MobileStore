import { Link } from "react-router-dom";

function Header({ title, actions }) {
  return (
    <div className="page-header">
      <div>
        <Link className="home-link" to="/">
          Kiemtra01
        </Link>
        <h1>{title}</h1>
      </div>
      <div className="header-actions">{actions}</div>
    </div>
  );
}

export default Header;
