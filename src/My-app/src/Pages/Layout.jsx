import { Outlet, Link } from "react-router-dom";
 
// Outlet - Renders the Current Route Selected
// Link - Set the URL and Keep Track of Browsing History
 
function Layout(){
    return(
        <>
        <nav>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/Blog">Blogs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/ppf">PPF App</Link></li>
              <li><Link to="/products">Products</Link></li>
            </ul>
        </nav>
 
        <Outlet/>
        </>
    )
}
export default Layout