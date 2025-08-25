import React, { useState, useEffect } from 'react'
import { Form, Input, message } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

import Spinner from '../components/Spinner'
import '../components/styles/RegisterPage.css'
const Register = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  //from the submit
  const submitHandler = async (values) => {
    //console.log(values);//for checking values whether the are accepted by the front end
    try {
      setLoading(true)
      await axios.post('http://localhost:3000/auth/register', values)
      message.success('Successfully Registered');
      navigate('/login')
    } catch (error) {
      setLoading(false)
      message.error('Invalid username or password')

    }
  };

  //prevent for login user
  useEffect(() => {
    if (localStorage.getItem('user')) {
      navigate('/')
    }
  }, [navigate]);
  return (
    <>
      <div className='register_page'>
        {loading && <Spinner />}
        <Form className='register-form'
          layout='vertcal' onFinish={submitHandler}>
          <h2>Register </h2>
          <Form.Item label="Name" name="name">
            <Input type='text' required />
          </Form.Item>
          <Form.Item label="Email" name="email">
            <Input type='email' required />
          </Form.Item>
          <Form.Item label="Password" name="password">
            <Input type='password' required placeholder='min 6 character' />
          </Form.Item>
          <div className='d-flex justify-content-between'>
            <Link to='/login'>Already Register ? Click Here to Login</Link>
          
            <button className='btn '>Register</button>
          </div>
        </Form>
      </div>
    </>
  )
}

export default Register
