import React, { useEffect, useState } from 'react';
import { Card, Table, Select, message, Typography, Tag } from 'antd';
import hotelapi from "../../api/hotelApi";

const { Title } = Typography;

function HotelManage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await hotelapi.getHotelList();
        if (res.success) {
          setList(res.data);
        }
      } catch (error) {
        message.error(`数据获取失败，请检查网络`);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, []);

  const handleStatusChange = async (value, record) => {
    try {

      const res = await hotelapi.changeHotelState({ id: record.id, state: value });
      
      if (res.success) {
        message.success(`${record.hotel_name} 状态已更新为 ${value}`)
        setList(prev => prev.map(item => 
          item.id === record.id ? { ...item, status: value } : item
        ));
      }
    } catch (error) {
      message.error(`修改失败，请检查网络`);
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: '酒店名称', dataIndex: 'hotel_name', key: 'hotel_name' },
    {
      title: '当前状态',
      dataIndex: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : status === 'pending' ? 'orange' : 'red'}>
          {status === 'active' ? '运营中' : status === 'pending' ? '待审核' : '下线'}
        </Tag>
      )
    },
    {
      title: '更改状态',
      key: 'action',
      render: (_, record) => (
        <Select
          defaultValue={record.status}
          style={{ width: 120 }}
          onChange={(value) => handleStatusChange(value, record)}
          options={[
            { value: 'active', label: '上线' },
            { value: 'rejected', label: '下线' },
            { value: 'pending', label: '审核中' },
          ]}
        />
      ),
    },
  ];

  return (
    <Card style={{ margin: 24 }}>
      <Title level={4}>酒店状态管理</Title>
      <Table 
        dataSource={list} 
        columns={columns} 
        rowKey="id" 
        loading={loading} 
      />
    </Card>
  );
}

export default HotelManage;