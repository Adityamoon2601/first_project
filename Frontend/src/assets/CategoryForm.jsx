import React from 'react'
import {Container} from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function CategoryForm({value,setValue,handleSubmit}) {
  return (
    <div>
      <Container className="text-center m-5">
        <h2 className='text-center mb-4'>Manage Category</h2>
       <Form className='w-25 mx-auto d-block' onSubmit={handleSubmit}>
      <Form.Group className="mb-4" controlId="formBasicName">
        <Form.Control type="text" placeholder="Enter Name" value={value}
        onChange={(e)=>setValue(e.target.value)} />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
    </Container>
    </div>
  )
}

export default CategoryForm