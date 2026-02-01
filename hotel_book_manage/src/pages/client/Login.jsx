import {
  Button,
  Card,
  Space,
  Input,
  Select,
  InputNumber,
  Typography,
  Flex,
} from "antd";
import { UserOutlined, LockOutlined, PhoneOutlined } from "@ant-design/icons";
import { useState } from "react";

const { Title, Text } = Typography;

function Login() {
  const [userName, setUserName] = useState("");
  const [userTel, setUserTel] = useState(null);
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(null);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* 整个卡片 */}

      <Card className="w-100 shadow-2xl rounded-2xl">
        {/* 最上面的标题 */}

        <div className="text-center mb-6">
          <Title level={3}>易宿管理系统</Title>
          <Text type="secondary">请使用商户或审核员账号登录</Text>
        </div>

        {/* 三行输入框和select */}

        <Space size="large" className="w-full">
          <Flex vertical gap="middle">
            {/* 用户名 */}
            <Input
              size="large"
              placeholder="请输入用户名"
              prefix={<UserOutlined className="text-gray-400" />}
              onChange={(e) => setUserName(e.target.value)}
            />

            {/* Tel */}
            <InputNumber
              size="large"
              placeholder="请输入手机号"
              style={{ width: '100%' }}
              prefix={<PhoneOutlined className="text-gray-400" />}
              controls={false}
              onChange={(val) => setUserTel(val)}
            />

            {/* 密码 */}
            <Input.Password
              size="large"
              placeholder="请输入密码"
              prefix={<LockOutlined className="text-gray-400" />}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* 角色选择 */}
            <Select
              size="large"
              className="w-full"
              placeholder="选择登录身份"
              onChange={(val) => setRole(val)}
              options={[
                { value: "merchant", label: "商户中心" },
                { value: "admin", label: "审核员后台" },
              ]}
            />

            {/* 登录/注册按钮 */}

            <Button
              type="primary"
              size="large"
              block
              className="h-12 font-bold"
              onClick={() =>
                console.log("登录信息：", { userName, userTel, password, role })
              }
            >
                登录
            </Button>

            {/* 最下面的提示语 */}

            <div className="text-center">
              <Text type="warning" className="text-xs">
                * 若为首次登录，系统将为您自动创建账号
              </Text>
            </div>
          </Flex>
        </Space>
      </Card>
    </div>
  );
}

export default Login;
