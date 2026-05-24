import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col';
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaRupeeSign } from "react-icons/fa";
import { useCart } from '../Context/cart';
function Home() {
  const [categories,setCatgeories]=useState([])
  const [prods,setProds]=useState([])
  const [checked,setChecked]=useState([])
  const [cart,setCart]=useCart([])
  function getallcategories()
    {
      fetch("http://localhost:4001/category/all-categories").then((res1)=>{
        res1.json().then((res2)=>{
          console.log(res2)
          setCatgeories(res2.categories)
        })
      })
    }
    useEffect(()=>{
      getallcategories()
    },[])
    function getallproducts()
      {
        fetch("http://localhost:4001/product/all-products").then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2)
            setProds(res2.products)
          })
        })
      }
      useEffect(()=>{
        getallproducts()
      },[])
      function handleFilter(value,id)
      {
        console.log(value,id)
        let all=[...checked]
        if(value)
        {
          all.push(id)
        }
        else
        {
          all=all.filter(c=>c!==id)
        }
        setChecked(all)
      }
      function filterProduct()
      {
        let data={checked}
        fetch("http://localhost:4001/product/filter-product",{
      method:"post",
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        setProds(res2.products)
      })
    })
      }
      useEffect(()=>{
        if(checked.length) filterProduct()
      },[checked])
  return (
    <div>
      <Container>
        <Row>
          <Col md={3} className='my-4'>
          <h4 className='my-4'>Filter By Category</h4>
            {
              categories.map((c,i)=>{
                return (
                  <Form.Check 
                    type="checkbox"
                    key={c._id}                
                    label={c.name}
                    className='mt-4 fs-5'
                    onChange={(e)=>handleFilter(e.target.checked,c._id)}
                  />
                )
              })
            }
            <Button variant='secondary' className='my-5 fs-5 px-3' onClick={()=>window.location.reload()}>Clear Filter</Button>
          </Col>
          <Col md={9}>
<h2 className='text-center my-4'>All Products</h2>
          <div class="row row-cols-1 row-cols-md-3 gap-4">
            {
              prods.map((p,i)=>{
                return (
                  <Card style={{ width: '18rem',height:"300px" }} className='text-center shadow border-0' key={p._id}>
                    <Card.Img variant="top" src={`http://localhost:4001/product/product-photo/${p._id}`} className='h-50 w-50 mx-auto d-block'/>
                    <Card.Body>
                      <Card.Title>{p.name}</Card.Title>
                      <Card.Text>
                        <h5>{p.description}</h5>
                        <h5><FaRupeeSign/> {p.price}</h5>
                      </Card.Text>
                      <Button variant="primary" onClick={()=>{
                                setCart([...cart,p])
                                localStorage.setItem("cart",JSON.stringify([...cart,p]))
                              }}>Add To Cart</Button>
                    </Card.Body>
                  </Card>
                )
              })
            }
            
          
          </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Home