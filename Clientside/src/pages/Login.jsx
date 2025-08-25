import React, { useState, useEffect } from 'react';
import { Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Spinner from '../components/Spinner';
import '../components/styles/Loginpage.css';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (values) => {
    try {
      setLoading(true);
      const { data } = await axios.post('http://localhost:3000/auth/login', values);

      setLoading(false);
      message.success('Logged Successfully');

      // Store user info + token
      localStorage.setItem(
        'user',
        JSON.stringify({
          ...data.user, // assuming your backend sends user info inside data.user
          token: data.token, // JWT token
          password: '', // remove password for safety
        })
      );

      navigate('/');
    } catch (error) {
      setLoading(false);
      message.error('Something went wrong, login failed');
    }
  };

  useEffect(() => {
    if (localStorage.getItem('user')) {
      navigate('/');
    }
  }, [navigate]);

  return (
    <div className='login-page'>
      {loading && <Spinner />}
      <div className='row container'>
        <h1>FINLYTICS</h1>
        <h3>Your Personal Finance Manager</h3>
        <div className='col-md-4 login-form'>
          <Form layout='vertical' onFinish={submitHandler}>
            <Form.Item label="Email" name="email">
              <Input type='email' required />
            </Form.Item>
            <Form.Item label="Password" name="password">
              <Input type='password' required />
            </Form.Item>
            <div className='d-flex justify-content-between'>
              <Link to='/register'>Not a User? Click Here to Register</Link>
              <button className='btn'>Login</button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
