import React from 'react'
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function SignUp() {
    const [name,setName] = useState()
    const [email,setEmail] = useState()
    const [password,setPassword] = useState()
    const [phone,setPhone] = useState()
    const [address,setAddress] = useState()
    const [answer,setAnswer] = useState()

      const navigate = useNavigate()
      function addUser(e)
      {
          e.preventDefault()
          let user = {name,email,password,phone,address,answer}

          fetch("http://localhost:4001/auth/create-user",{
               method:"post",
               headers:{
                 "content-type":"application/json"
               },
               body:JSON.stringify(user)
          }).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                alert("SignIn Sucessfull")
                navigate('/signin')
            })
        })
      }
  return (
    <div>
        <Container className="mt-5 text-center">
       <Form className="w-25 mx-auto d-block" onSubmit={addUser}>
             <h3 className="mb-4">SignUp</h3>
      <Form.Group className="mb-3" controlId="formGroupName">
        <Form.Control type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPhone">
        <Form.Control type="text" placeholder="Enter Phone No." value={phone} onChange={(e)=>setPhone(e.target.value)}/>
      </Form.Group>
       <Form.Group className="mb-3" controlId="formGroupAddress">
        <Form.Control type="text" placeholder="Enter Address" value={address} onChange={(e)=>setAddress(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupAnswer">
        <Form.Control type="text" placeholder="Favorite Sports?" value={answer} onChange={(e)=>setAnswer(e.target.value)} />
      </Form.Group>
       <Button variant="primary" type="submit" className="my-3">Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default SignUp