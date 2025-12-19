// src/pages/Dashboard.jsx
import React from 'react';
import { Typography, Card } from 'antd';
import MainLayout from '../components/Layout/MainLayout';
import { useAuth } from '../contexts/AuthContext';

const { Title, Text } = Typography;

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <MainLayout>
      <Title level={3}>Dashboard</Title>
      <Card>
        <Text>Selamat datang, {user?.name}!</Text>
      </Card>
    </MainLayout>
  );
}
