import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Adminmenu from '../assets/Adminmenu'
import Card from 'react-bootstrap/Card';
import { useAuth } from '../Context/auth'

function AdminDashboard() {
  const [auth] = useAuth()
  return (
    <div>
        <Container>
            <Row>
               <Col md={3}>
                <Adminmenu/>
               </Col>
               <Col md={9}>
                <Card style={{ width: '24rem' }} className="m-5 p-2">
      <Card.Body>
        <Card.Title>Admin Name: {auth.user.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">Email Address: {auth.user.email}</Card.Subtitle>
        <Card.Text>
          <p>Address: {auth.user.address}</p>
          <p>Phone: {auth.user.phone}</p>
        </Card.Text>
      </Card.Body>
    </Card>
               </Col>
            </Row>
        </Container>
    </div>
  )
}

export default AdminDashboard