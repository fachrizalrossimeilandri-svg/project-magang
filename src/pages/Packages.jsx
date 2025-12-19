// src/pages/Packages.jsx
import React, { useEffect, useState } from 'react';
import {
  Row,
  Col,
  Card,
  Tag,
  Button,
  Select,
  Space,
  Typography,
  message,
  Spin,
} from 'antd';
import MainLayout from '../components/Layout/MainLayout';
import { useAuth } from '../contexts/AuthContext';
import { apiGet, apiPost } from '../api/apiClient';

const { Title, Text } = Typography;
const { Option } = Select;

export default function Packages() {
  const { user } = useAuth();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [operator, setOperator] = useState();
  const [type, setType] = useState();

  const fetchPackages = async () => {
    try {
      setLoading(true);
      let query = '/packages';
      const params = [];
      if (operator) params.push(`operator=${operator}`);
      if (type) params.push(`type=${type}`);
      if (params.length) query += `?${params.join('&')}`;

      const data = await apiGet(query);
      setPackages(data);
    } catch (err) {
      message.error('Gagal memuat paket');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [operator, type]);

  const handleBuy = async (pkg) => {
    if (!user) return message.error('Silakan login ulang');
    try {
      await apiPost('/transactions', {
        userId: user.id,
        packageId: pkg.id,
        phone: user.phone,
        status: 'SUCCESS',
        createdAt: new Date().toISOString(),
      });
      message.success(`Pembelian ${pkg.name} berhasil`);
    } catch (err) {
      message.error('Transaksi gagal');
    }
  };

  return (
    <MainLayout>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Title level={3}>Paket Data</Title>
          <Space>
            <Select
              allowClear
              placeholder="Filter operator"
              style={{ width: 160 }}
              value={operator}
              onChange={setOperator}
            >
              <Option value="Telkomsel">Telkomsel</Option>
              <Option value="XL">XL</Option>
              <Option value="Indosat">Indosat</Option>
            </Select>
            <Select
              allowClear
              placeholder="Jenis paket"
              style={{ width: 160 }}
              value={type}
              onChange={setType}
            >
              <Option value="internet">Internet</Option>
              <Option value="combo">Combo</Option>
              <Option value="unlimited">Unlimited</Option>
            </Select>
          </Space>
        </div>

        {loading ? (
          <Spin />
        ) : (
          <Row gutter={[16, 16]}>
            {packages.map((pkg) => (
              <Col xs={24} sm={12} md={8} lg={6} key={pkg.id}>
                <Card
                  title={pkg.name}
                  bordered
                  extra={<Tag color="blue">{pkg.operator}</Tag>}
                >
                  <Space direction="vertical">
                    <Text strong>{pkg.quota}</Text>
                    <Text type="secondary">Masa aktif: {pkg.validity}</Text>
                    <Text strong style={{ fontSize: 18 }}>
                      Rp {pkg.price.toLocaleString('id-ID')}
                    </Text>
                    {pkg.tag && <Tag color="volcano">{pkg.tag}</Tag>}
                    <Button type="primary" block onClick={() => handleBuy(pkg)}>
                      Beli Sekarang
                    </Button>
                  </Space>
                </Card>
              </Col>
            ))}
            {packages.length === 0 && !loading && (
              <Text>Tidak ada paket yang cocok dengan filter.</Text>
            )}
          </Row>
        )}
      </Space>
    </MainLayout>
  );
}
