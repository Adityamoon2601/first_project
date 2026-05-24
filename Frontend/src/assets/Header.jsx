import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';
import { FaCartShopping } from "react-icons/fa6";
import { useAuth } from '../Context/auth';
import { useCart } from '../Context/cart';
import SearchInput from '../assets/SearchInput'

function Header() {
  const [auth, setAuth] = useAuth();
  const [cart] = useCart();

  function handleLogout() {
    localStorage.removeItem("auth");

    setAuth({
      user: null,
      token: ""
    });
  }

  return (
    <Navbar bg="green" data-bs-theme="dark">
      <Container>

        <Navbar.Brand as={NavLink} to="/">
          G-Mart
        </Navbar.Brand>

        <SearchInput />

        <Nav className="ms-auto">

          <NavLink to="/">Home</NavLink>

          {!auth?.user ? (
            <>
              <NavLink to="/signin">Signin</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </>
          ) : (
            <NavDropdown
              title={auth?.user?.name}
              id="basic-nav-dropdown"
            >
              <NavLink
                to={`/dashboard/${auth?.user?.role === 1 ? "admin" : "user"}`}
                className="dropdown-item"
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/signin"
                onClick={handleLogout}
                className="dropdown-item"
              >
                Signout
              </NavLink>

            </NavDropdown>
          )}

          <NavLink to="/cartitems">
            <FaCartShopping />
            <sup>{cart?.length || 0}</sup>
          </NavLink>

        </Nav>
      </Container>
    </Navbar>
  )
}

export default Header