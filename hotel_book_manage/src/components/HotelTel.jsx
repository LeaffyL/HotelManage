import { Drawer, Button, List } from "antd";
import { PhoneOutlined, CopyOutlined, CloseOutlined } from "@ant-design/icons";
import { message } from "antd";

export default function HotelTelDrawer({ visible, data, onClose }) {

  if (!data) return null;

  const phoneNumber = data.phone || "021-12345678";

  const handleCopy = () => {
    navigator.clipboard.writeText(phoneNumber);
    message.success("号码已复制到剪贴板");
  };

  return (
    <Drawer
      open={visible}
      onClose={onClose}
      placement="bottom"
      closable={false}
      styles={{
        wrapper: { height: "85vh" },
        content: { borderRadius: "24px 24px 0 0" },
        body: { padding: "24px 16px" },
      }}
    >
      {/* ：标题和关闭按钮 */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 m-0">联系酒店</h3>
        <Button 
          type="text" 
          shape="circle" 
          icon={<CloseOutlined className="text-gray-400" />} 
          onClick={onClose} 
        />
      </div>

      {/* 内容 */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <PhoneOutlined className="text-blue-600 text-lg" />
            </div>
            <div>
              <div className="text-xs text-gray-400">前台电话</div>
              <div className="text-base font-medium text-gray-800 tracking-wider">
                {phoneNumber}
              </div>
            </div>
          </div>
          
          <Button 
            type="text" 
            icon={<CopyOutlined />} 
            onClick={handleCopy}
            className="text-gray-400"
          />
        </div>
      </div>

      {/* 底部拨打 */}
      <Button
        type="primary"
        size="large"
        block
        icon={<PhoneOutlined />}
        href={`tel:${phoneNumber}`}
        className="h-12 rounded-xl font-bold bg-blue-600 shadow-lg shadow-blue-100"
      >
        立即拨打
      </Button>
      

      <div className="h-4" />
    </Drawer>
  );
}