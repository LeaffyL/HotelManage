import React from 'react';
import { Card, List, Button, message } from 'antd';

function HotelReview() {
  const hotels = JSON.parse(localStorage.getItem('hotels') || '[]');
  const pending = hotels.filter(h => h.status === 'pending');

  const approve = (id) => {
    const updated = hotels.map(h => h.id === id ? { ...h, status: 'published' } : h);
    localStorage.setItem('hotels', JSON.stringify(updated));
    message.success('已发布');
    window.location.reload();
  };

  const reject = (id) => {
    const updated = hotels.map(h => h.id === id ? { ...h, status: 'rejected' } : h);
    localStorage.setItem('hotels', JSON.stringify(updated));
    message.success('已拒绝');
    window.location.reload();
  };

  return (
    <Card title="管理员 - 酒店审核">
      <List
        dataSource={pending}
        renderItem={item => (
          <List.Item actions={[
            <Button type="primary" onClick={() => approve(item.id)}>通过</Button>,
            <Button danger onClick={() => reject(item.id)}>拒绝</Button>
          ]}>
            <List.Item.Meta title={item.name} description={item.address} />
          </List.Item>
        )}
      />
    </Card>
  );
}

export default HotelReview;
