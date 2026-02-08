import React from 'react';
import { Form, Input, Button, Select, message, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Option } = Select;

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
 
  const onFinish = async (values) => {
    if (values.password !== values.confirm) {
      message.error('两次输入的密码不一致');
      return;
    }
    const res = await register(values.user_name, values.password, values.role);
    if (res.success) {
      message.success('注册成功，请登录');
      navigate('/login');
    } else {
      message.error(res.error || '注册失败');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 60 }}>
      <Card style={{ width: 520 }} title="用户注册">
        <Form name="register" onFinish={onFinish} layout="vertical">
          <Form.Item
            label="用户名"
            name="user_name"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="确认密码"
            name="confirm"
            rules={[{ required: true, message: '请确认密码' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="注册角色"
            name="role"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="选择角色">
              <Option value="merchant">商户</Option>
              <Option value="manager">管理员</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              注册
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default Register;
