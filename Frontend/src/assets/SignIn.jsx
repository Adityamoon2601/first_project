import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../Context/auth'

function SignIn() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [auth, setAuth] = useAuth()

  const navigate = useNavigate()

  function loginUser(e) {
    e.preventDefault()

    let user = { email, password }

    fetch("http://localhost:4001/auth/create-login", {
      method: "post",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(user)
    })
      .then(res => res.json())
      .then(res2 => {
        console.log(res2)

        if (!res2.success) {
          alert(res2.message || "Login failed")
          return
        }

        alert("SignIn Successful")

        setAuth({
          ...auth,
          user: res2.user,
          token: res2.token
        })

        localStorage.setItem("auth", JSON.stringify(res2))
        navigate('/')
      })
  }

  return (
    <Container className="mt-5 text-center">
      <Form className="w-25 mx-auto" onSubmit={loginUser}>
        <h3 className="mb-4">Sign In</h3>

        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="my-3 w-100">
          Submit
        </Button>

        <div>
          <Link to="/forgotpass" className="text-dark text-decoration-none">
            Forgot Password
          </Link>
        </div>

        <div className="mt-3">
          New user?{" "}
          <Link to="/signup" className="text-primary text-decoration-none">
            Create an account
          </Link>
        </div>
      </Form>
    </Container>
  )
}

export default SignIn