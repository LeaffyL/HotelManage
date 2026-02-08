import React from 'react';
import { Card, Button, Form, Input, message } from 'antd';

function HotelManage() {
  const onFinish = (values) => {
    const hotels = JSON.parse(localStorage.getItem('hotels') || '[]');
    const newHotel = { ...values, id: Date.now(), status: 'pending' };
    hotels.push(newHotel);
    localStorage.setItem('hotels', JSON.stringify(hotels));
    message.success('酒店已保存，等待管理员审核');
  };

  return (
    <Card title="商户 - 酒店管理">
      <Form layout="vertical" onFinish={onFinish} initialValues={{ name: '', address: '', price: 0 }}>
        <Form.Item label="酒店名称" name="name" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="地址" name="address" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item label="房价" name="price" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">保存并提交审核</Button>
        </Form.Item>
      </Form>
    </Card>
  );
}

export default HotelManage;
