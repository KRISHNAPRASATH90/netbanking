import { Link } from "react-router-dom"
const Navbar=()=>{
    return <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">SecureBanking</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="/userLogin">User</Link>
              </li>
              <li className="nav-item">
                   <Link className="nav-link" to="/adminLogin">Admin</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
}

export default Navbar