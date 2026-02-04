import React from 'react';
import { Form, Input, Button, message, Card, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const { Text } = Typography;

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = (values) => {
    const res = login(values.username, values.password);
    if (res.success) {
      message.success('登录成功');
      const role = res.user?.role;
      if (role === 'merchant') navigate('/merchant/manage');
      else if (role === 'admin') navigate('/admin/review');
      else navigate('/');
    } else {
      message.error(res.error || '登录失败');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 60 }}>
      <Card style={{ width: 420 }} title="用户登录">
        <Form name="login" onFinish={onFinish} layout="vertical">
          <Form.Item
            label="用户名"
            name="username"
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

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              登录
            </Button>
          </Form.Item>

          <Form.Item>
            <Button type="link" onClick={() => navigate('/register')}>
              去注册
            </Button>
          </Form.Item>
        </Form>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Text type="secondary">登录后系统将根据账号自动识别角色（商户/管理员）</Text>
        </div>
      </Card>
    </div>
  );
}

export default Login;
