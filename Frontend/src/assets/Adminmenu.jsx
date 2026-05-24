import React from 'react'
import ListGroup from 'react-bootstrap/ListGroup';
import { NavLink } from 'react-router-dom'

function Adminmenu() {
  return (
    <div>
     <ListGroup className="p-5">
      <ListGroup.Item><NavLink to="/dashboard/admin/createcategory">Category</NavLink></ListGroup.Item>
      <ListGroup.Item><NavLink to="/dashboard/admin/createproduct">Create Product</NavLink></ListGroup.Item>
      <ListGroup.Item><NavLink to="/dashboard/admin/products">Products</NavLink></ListGroup.Item>
      <ListGroup.Item><NavLink to="/dashboard/admin/users">Users</NavLink></ListGroup.Item>
    </ListGroup>
    </div>
  )
}

export default Adminmenu