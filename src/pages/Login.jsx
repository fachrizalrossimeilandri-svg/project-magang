// src/pages/Login.jsx
import React from 'react';
import { Card, Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const { Title, Text } = Typography;

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  if (user) {
    return <Navigate to="/" replace />;
  }

  const onFinish = async (values) => {
    try {
      await login(values.email, values.password);
      message.success('Login berhasil');
      navigate('/', { replace: true });
    } catch (err) {
      message.error(err.message || 'Login gagal');
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #1890ff 0%, #73d13d 100%)',
      }}
    >
      <Card style={{ width: 360, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3}>DataX Store</Title>
          <Text type="secondary">Login untuk membeli paket data</Text>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ email: 'user@test.com', password: '123456' }}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Email wajib diisi' },
              { type: 'email', message: 'Format email tidak valid' },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="user@test.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Password wajib diisi' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
