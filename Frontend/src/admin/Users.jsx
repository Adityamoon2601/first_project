import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Adminmenu from '../assets/Adminmenu'
import { useState , useEffect} from 'react'

function Users() {
    const [users,setUsers] = useState([])
    function getUsers()
    {
        fetch("http://localhost:4001/auth/allusers").then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                setUsers(res2.users)
            })
        })
    }
    useEffect(()=>{
        getUsers()
    },[])
  return (
    <div>
        <Container>
      <Row>
        <Col md={3}>
        <Adminmenu/>
      </Col>
      <Col md={9}>
      <h3 className="text-center mt-4">All Users</h3>
      <table className='table m-5'>
        <thead>
            <tr><th>NAME</th><th>EMAIL ADDRESS</th><th>ADDRESS</th><th>PHONE NUMBER</th></tr>
         </thead>
         <tbody>
            {
                users.map((u,i)=>{
                    return(
                        <tr key={i}>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.address}</td>
                            <td>{u.phone}</td>
                        </tr>
                    )
                })
            }
      </tbody>
      </table>
      </Col>
      </Row>
    </Container>
    </div>
  )
}

export default Users