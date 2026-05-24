import React, { useState } from 'react'
import { useCart } from '../Context/cart.jsx'
import { useAuth } from '../Context/auth.jsx'
import Container from 'react-bootstrap/esm/Container'
import Button from 'react-bootstrap/Button'
import { FaRupeeSign } from "react-icons/fa"
import { useNavigate } from 'react-router-dom'

function Cartitems() {
  const [cart, setCart] = useCart()
  const [auth] = useAuth()
  const [address, setAddress] = useState("")

  const navigate = useNavigate()

  const gettotal = () => {
    return cart.reduce(
      (total, item) => total + item.price,
      0
    )
  }

  function removecartitem(cid) {
    let myCart = [...cart]

    let index = myCart.findIndex(
      item => item._id === cid
    )

    myCart.splice(index, 1)

    setCart(myCart)

    localStorage.setItem(
      "cart",
      JSON.stringify(myCart)
    )
  }

  function purchaseItems() {

    if (!address.trim()) {
      alert("Please enter delivery address")
      return
    }

    alert("Purchase Successful")

    setCart([])

    localStorage.removeItem("cart")

    navigate("/")
  }

  return (
    <div>
      <Container className='text-center mt-4'>

        <h2>
          Hello!!! {auth?.user?.name || "Guest"}
        </h2>

        <h4>
          {
            auth?.token
              ? cart.length > 1
                ? `You have ${cart.length} products in your cart`
                : `You have ${cart.length} product in your cart`
              : "Please login to check your cart"
          }
        </h4>

        {auth?.token ? (
          <>
            <table className='table mt-4'>

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {
                  cart.map((c) => (
                    <tr key={c._id}>

                      <td>
                        <img
                          src={`http://localhost:4001/product/product-photo/${c._id}`}
                          height={80}
                          width={80}
                          alt=""
                        />
                      </td>

                      <td>{c.name}</td>

                      <td>
                        <FaRupeeSign />
                        {" "}
                        {c.price}
                      </td>

                      <td>
                        <Button
                          variant='danger'
                          onClick={() =>
                            removecartitem(c._id)
                          }
                        >
                          Remove
                        </Button>
                      </td>

                    </tr>
                  ))
                }
              </tbody>

              <tfoot>
                <tr>
                  <td colSpan={2}>
                    <strong>Total Price:</strong>
                  </td>

                  <td colSpan={2}>
                    <FaRupeeSign />
                    {" "}
                    {gettotal()}
                  </td>
                </tr>
              </tfoot>

            </table>

            <div className='border p-4 rounded shadow w-50 mx-auto mt-5'>

              <h3 className='mb-4'>
                Checkout
              </h3>

              <div className='mb-3'>

                <label className='form-label'>
                  Delivery Address
                </label>

                <textarea
                  className='form-control'
                  rows="3"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  placeholder='Enter your address here'
                />

              </div>

              <h5 className='mb-4'>
                Total Amount:
                <FaRupeeSign />
                {" "}
                {gettotal()}
              </h5>

              <div className='d-flex justify-content-center gap-3'>

                <Button
                  variant='success'
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </Button>

                <Button
                  variant='primary'
                  disabled={cart.length === 0}
                  onClick={purchaseItems}
                >
                  Purchase
                </Button>

              </div>

            </div>
          </>
        ) : null}

      </Container>
    </div>
  )
}

export default Cartitems