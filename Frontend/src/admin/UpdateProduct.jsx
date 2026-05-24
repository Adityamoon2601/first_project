import React from 'react'
import { useState, useEffect } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/esm/Container';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';
import { useAuth } from '../Context/auth';
import { useNavigate, useParams } from 'react-router-dom';
import Adminmenu from '../assets/Adminmenu';

function UpdateProduct() {
    const [categories, setCatgeories] = useState([])
      const [name, setName] = useState("")
      const [price, setPrice] = useState("")
      const [description, setDescription] = useState("")
      const [quantity, setQuantity] = useState("")
      const [category, setCategory] = useState("")
      const [photo, setPhoto] = useState("")
      const [id,setId]=useState(null)
      const params=useParams()
      const [auth, setAuth] = useAuth()
      const navigate=useNavigate()
      function getallcategories() {
        fetch("http://localhost:4001/category/all-categories").then((res1) => {
          res1.json().then((res2) => {
            console.log(res2)
            setCatgeories(res2.categories)
          })
        })
      }
      useEffect(() => {
        getallcategories()
      }, [])
      function getsingleproduct()
      {
         fetch(`http://localhost:4001/product/single-product/${params.slug}`).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2)
            setName(res2.product.name)
            setPrice(res2.product.price)
            setDescription(res2.product.description)
            setQuantity(res2.product.quantity)
            setCategory(res2.product.category._id)
            setId(res2.product._id)
          })
        })
      }
      useEffect(()=>{
        getsingleproduct()
      },[])
      function updateproduct(e)
      {
        e.preventDefault()
        const prod=new FormData()
        prod.append("name",name)
        prod.append("price",price)
        prod.append("description",description)
        prod.append("quantity",quantity)
        prod.append("category",category)
        prod.append("photo",photo)
        fetch(`http://localhost:4001/product/update-product/${id}`,{
          method:"put",
          headers:{
            "authorization":auth?.token
          },
          body:prod
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2)
            naviage("/dashboard/admin/Product")
          })
        })
      }
      function delprod(id)
      {
        fetch(`http://localhost:4001/product/product-delete/${id}`,{
          method:"delete",
          headers:{
            "authorization":auth?.token
          }
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2)
            naviage("/dashboard/admin/Product")
          })
        })
      }
  return (
    <div>
        <Container className='mt-5 text-center'>
                <Row>
                  <Col md={3}>
                  <Adminmenu/>
                  </Col>
                  <Col md={9}>
                  <Form className='w-50 mx-auto d-block mt-5' onSubmit={updateproduct}>
                  <h2 className='my-4'>Update Product</h2>
                  <Form.Select aria-label="Default select example" className='mb-3' name='category' onChange={(e)=>setCategory(e.target.value)}>
                    {
                      categories.map((c, i) => {
                        return (
                          <option value={c._id} key={c._id}>{c.name}</option>
                        )
                      })
                    }
                  </Form.Select>
                  <Form.Group className="mb-3" controlId="formGroupName">
                    <Form.Control type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)}/>
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formGroupPrice">
                    <Form.Control type="text" placeholder="Enter Price" value={price} onChange={(e)=>setPrice(e.target.value)} />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formGroupDescription">
                    <Form.Control type="text" placeholder="Enter Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formGroupQuantity">
                    <Form.Control type="text" placeholder="Enter Quantity" value={quantity} onChange={(e)=>setQuantity(e.target.value)} />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formGroupImage">
                    <Form.Control type="file" name="photo" accept='image/*' onChange={(e)=>setPhoto(e.target.files[0])}/>
                  </Form.Group>
                  <Button variant='primary' type='submit'>Update Product</Button>
                  <Button variant='danger' onClick={()=>delprod(id)} className='ms-3'>Delete Product</Button>
                </Form>
                  </Col>
                </Row>
                
              </Container>
    </div>
  )
}

export default UpdateProduct