import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>

          <Col md={4}>
            <h4>G-Mart Store</h4>
            <p>Your one-stop destination for shopping.</p>
          </Col>

          <Col md={4}>
            <h5>Quick Links</h5>

            <p><Link to="/">Home</Link></p>
            <p><Link to="/cartitems">Cart</Link></p>
            <p><Link to="/signin">Login</Link></p>
          </Col>

          <Col md={4}>
            <h5>Contact</h5>
            <p>Email: support@dmart.com</p>
            <p>Phone: +91 9876543210</p>
          </Col>

        </Row>

        <hr />

        <div className="footer-bottom">
          © {new Date().getFullYear()} G-Mart Store | All Rights Reserved
        </div>

      </Container>
    </footer>
  )
}

export default Footer