import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { FaRupeeSign } from "react-icons/fa";
import "../Products.css";

function Product({ p, cart, setCart }) {
  return (
    <Card className="product-card">
      <Card.Img
        variant="top"
        src={`http://localhost:4001/product/product-photo/${p._id}`}
        className="product-img"
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title className="product-title">
          {p.name}
        </Card.Title>

        <Card.Text className="product-desc">
          {p.description}
        </Card.Text>

        <h3 className="product-price">
          <FaRupeeSign /> {p.price}
        </h3>

        <Button
          className="cart-btn mt-auto"
          onClick={() => {
            setCart([...cart, p])
            localStorage.setItem(
              "cart",
              JSON.stringify([...cart, p])
            )
          }}
        >
          🛒 Add To Cart
        </Button>
      </Card.Body>
    </Card>
  )
}

export default Product