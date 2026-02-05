import { Drawer, Button, InputNumber } from "antd";
import { CloseOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";

export default function RoomDetailDrawer({ visible, onClose, data }) {
  if (!data) return null;

  const [count, setCount] = useState(1);

  useEffect(() => {
    if (visible) setCount(1);
  }, [visible]);

  return (
    <Drawer
      placement="bottom"
      onClose={onClose}
      open={visible}
      closable={false}
      styles={{
        wrapper: { height: "85vh" },
        mask: { backgroundColor: "rgba(0, 0, 0, 0.45)" },
        body: { padding: 0, display: "flex", flexDirection: "column", height: "100%" },
        content: { borderRadius: "24px 24px 0 0", overflow: "hidden" }
      }}
    >
      {/* 顶部图片区域 */}
      <div className="relative h-64 shrink-0 bg-gray-200">
        <img
          src={data.img}
          alt={data.name}
          className="w-full h-full object-cover"
        />
        <div
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/30 backdrop-blur-md p-2 rounded-full cursor-pointer flex items-center justify-center active:scale-95 transition-transform z-10"
        >
          <CloseOutlined className="text-white text-sm" />
        </div>
      </div>

      {/* 中间内容区域 */}
      <div className="flex-1 overflow-y-auto p-5 pb-4 bg-white">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{data.name}</h2>
          <p className="text-sm text-gray-500 mt-1">{data.specs || "暂无规格描述"}</p>
        </div>

        {/* 房间属性 */}
        <div className="space-y-3 bg-gray-50 p-4 rounded-xl">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">楼层</span>
            <span className="text-gray-900 font-semibold">{data.floor || "5-10层"}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">面积</span>
            <span className="text-gray-900 font-semibold">35-40㎡</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">设施</span>
            <span className="text-gray-900 font-semibold">独立卫浴 / 免费WIFI</span>
          </div>
        </div>

        {/* 数量选择 */}
        <div className="mt-8 flex justify-between items-center py-4 border-t border-b border-gray-100">
          <div className="flex flex-col">
             <span className="font-bold text-gray-800 text-lg">预订间数</span>
             <span className="text-xs text-gray-400 mt-0.5">每单限购 10 间</span>
          </div>
          <InputNumber
            min={1}
            max={10}
            value={count}
            onChange={setCount}
            className="w-24"
            size="large"
          />
        </div>
      </div>

      {/* 底部提交按钮区域 */}
      <div className="shrink-0 p-4 bg-white border-t border-gray-100 flex items-center justify-between pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-20">
        <div className="flex flex-col">
          <div className="flex items-baseline gap-0.5">
            <span className="text-red-500 text-sm font-bold">¥</span>
            <span className="text-red-500 text-3xl font-black tracking-tight">
              {data.price * count}
            </span>
          </div>
          <span className="text-xs text-gray-400">
            已选 {count} 间
          </span>
        </div>

        <Button
          type="primary"
          danger
          size="large"
          className="h-12 px-8 rounded-full text-base font-bold bg-linear-to-r from-orange-500 to-red-500 border-none shadow-lg shadow-orange-200"
          onClick={() => {
            alert(`提交预订：${data.name}，数量：${count}间`);
          }}
        >
          立即预订
        </Button>
      </div>
    </Drawer>
  );
}