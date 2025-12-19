// src/pages/Transactions.jsx
import React, { useEffect, useState } from 'react';
import { Table, Tag, Typography, message, Space } from 'antd';
import MainLayout from '../components/Layout/MainLayout';
import { useAuth } from '../contexts/AuthContext';
import { apiGet } from '../api/apiClient';

const { Title } = Typography;

export default function Transactions() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const [transactions, packages] = await Promise.all([
        apiGet(`/transactions?userId=${user.id}`),
        apiGet('/packages'),
      ]);

      const mapped = transactions.map((tx) => {
        const pkg = packages.find((p) => p.id === tx.packageId);
        return {
          key: tx.id,
          id: tx.id,
          packageName: pkg?.name || 'Paket tidak ditemukan',
          phone: tx.phone,
          status: tx.status,
          price: pkg?.price || 0,
          createdAt: tx.createdAt,
        };
      });

      setRows(mapped);
    } catch (err) {
      message.error('Gagal memuat transaksi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const columns = [
    {
      title: 'Tanggal',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (val) => new Date(val).toLocaleString('id-ID'),
    },
    {
      title: 'Paket',
      dataIndex: 'packageName',
      key: 'packageName',
    },
    {
      title: 'Nomor Tujuan',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Total',
      dataIndex: 'price',
      key: 'price',
      render: (val) => `Rp ${val.toLocaleString('id-ID')}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === 'SUCCESS') color = 'green';
        if (status === 'PENDING') color = 'gold';
        if (status === 'FAILED') color = 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  return (
    <MainLayout>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Title level={3}>Transaksi Saya</Title>
        <Table
          columns={columns}
          dataSource={rows}
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Space>
    </MainLayout>
  );
}
