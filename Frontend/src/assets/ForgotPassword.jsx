import React from 'react'
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ForgotPassword() {
    const [email,setEmail] = useState()
    const [newPassword,setNewPassword] = useState()
    const [answer,setAnswer] = useState()

    const navigate = useNavigate()
    function changePass(e)
    {
        e.preventDefault()
          let user = {email,newPassword,answer}

          fetch("http://localhost:4001/auth/forgotpass",{
               method:"post",
               headers:{
                 "content-type":"application/json"
               },
               body:JSON.stringify(user)
          }).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                alert("Password Reset Sucessfully")
                navigate('/signin')
            })
        })
    }
  return (
    <div>
        <Container className="mt-5 text-center">
       <Form className="w-25 mx-auto d-block" onSubmit={changePass}>
             <h3 className="mb-4">Change Password Form</h3>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} />
      </Form.Group>
       <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="text" placeholder="Favorite Sports" value={answer} onChange={(e)=>setAnswer(e.target.value)} />
      </Form.Group>
       <Button variant="primary" type="submit" className="my-3">Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default ForgotPassword