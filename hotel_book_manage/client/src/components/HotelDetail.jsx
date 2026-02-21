import { useLocation, useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import HotelDatePicker from "./datepicker";
import RoomDetailDrawer from "./RoomDetailDrawer";
import HotelTelDrawer from "./HotelTel";

import * as Icons from "@ant-design/icons";
const IconMap = {
  ApartmentOutlined: Icons.ApartmentOutlined,
  ShopOutlined: Icons.ShopOutlined,
  CarOutlined: Icons.CarOutlined,
  CoffeeOutlined: Icons.CoffeeOutlined,
};

import {
  Tag,
  Button,
  Space,
  Input,
  Select,
  Flex,
  Typography,
  List,
  Divider,
  Skeleton,
} from "antd";
import CheckableTag from "antd/es/tag/CheckableTag";
import { jsx } from "react/jsx-runtime";

function HotelDetail({}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { hotelInfo, checkTime } = location.state;
  const [tagOfDetail1, setTags1] = useState([]);
  const [tagOfDetail2, setTags2] = useState([]);
  const passDate = () => {}; //充当占位的作用


  const collectHotel = () => {console.log("还没写")}; //目前还没写

  const [roomDetailDrawerVisible, setRoomDetailDrawerVisible] = useState(false);
  const [roomDetailDrawerData, setRoomDetailData] = useState({});
  const openRoomDetailDrawer = (data) => {
    setRoomDetailData(data);
    setRoomDetailDrawerVisible(true);
  };
  const closeRoomDetailDrawer = () => {
    setRoomDetailDrawerVisible(false);
  };

  const [hotelTelDrawerData,setHotelTelDrawerData] = useState(null);
  const [hotelTelDrawerVisible, setHotelTelDrawerVisible] = useState(false);
  const openHotelTelDrawer = (data) => {
    setHotelTelDrawerData(data);
    setHotelTelDrawerVisible(true);
  }
  const closeHotelTelDrawer = () => {
    setHotelTelDrawerVisible(false);
  } 

  const typesListRef = useRef(null)
  const scrollToTypes = () => {
      if(typesListRef.current){
        typesListRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      }
  }

  const mapButton = () => {
    console.log("还没写,点了也没用");
  };
  return (
    <div id="scrollableDiv" className="overflow-visible min-h-screen">
      <div className="sticky top-s0 z-50 flex items-center justify-between px-2 py-1 bg-white/70 backdrop-blur-md border-b border-gray-100">
        {/* 顶部的header */}
        <div className="flex items-center flex-1 min-w-0">
          <Button
            type="text"
            icon={<Icons.ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          />
          <h1 className="text-base font-bold m-0 ml-1 truncate">
            {hotelInfo.name}
          </h1>
        </div>

        {/* 地图按钮 */}
        <div className="shrink-0">
          <Button
            type="text"
            onClick={mapButton}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              height: "auto",
              padding: "4px 8px",
            }}
          >
            <Icons.EnvironmentOutlined style={{ fontSize: "18px" }} />
            <span style={{ fontSize: "10px" }}>地图</span>
          </Button>
        </div>
      </div>

      {/* 顶部的banner */}
      <div className="relative w-full h-64 overflow-hidden bg-gray-200">
        {/* 图片层 */}
        <img
          className="w-full h-full object-cover"
          src={hotelInfo.image}
          alt="hotel-banner"
        />

        {/* 防止浅色图片导致标签文字看不清 */}
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        {/* 标签容器 */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto no-scrollbar">
          {hotelInfo.tags.map((tag) => {
            const isSelected = tagOfDetail1.includes(tag);
            return (
              <CheckableTag
                key={tag}
                checked={isSelected}
                onChange={(checked) => {
                  setTags1((prev) =>
                    checked ? [...prev, tag] : prev.filter((t) => t !== tag),
                  );
                }}
                className={`
            m-0 px-3 py-1 rounded-full text-xs transition-all border
            ${
              isSelected
                ? "bg-white text-blue-600 border-white shadow-md"
                : "bg-black/20 text-white border-white/30 backdrop-blur-md"
            }
          `}
              >
                {tag}
              </CheckableTag>
            );
          })}
        </div>
      </div>

      <div>
        {/* 整个下面的内容 */}

        <div className="flex flex-col gap-5 p-4 bg-white rounded-t-3xl -mt-5 relative z-10">
          {/* 名称，星级,排名 */}
          <section className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                {hotelInfo.name}
              </h1>
              <div className="flex text-orange-400 text-xs tracking-tighter">
                {"★".repeat(hotelInfo.star)}
              </div>
            </div>
            {hotelInfo.rankInfo && (
              <div className="text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md self-start font-medium">
                {hotelInfo.rankInfo}
              </div>
            )}
          </section>

          {/* 基础设施 */}
          <div className="flex gap-6 overflow-x-auto no-scrollbar py-1">
            {hotelInfo.facilities.map((item, index) => {
              const IconComponent = IconMap[item.icon];
              return (
                <div
                  key={index}
                  className="flex flex-col items-center shrink-0 gap-1"
                >
                  <div className="p-2 bg-gray-50 rounded-full text-gray-700">
                    {IconComponent && (
                      <IconComponent style={{ fontSize: "18px" }} />
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500 scale-90">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 评价卡片 */}
          <div
            className="bg-blue-50/50 p-3 rounded-2xl flex flex-col gap-2 active:bg-blue-100/50 transition-colors"
            onClick={() => console.log("跳转评价,还没写")}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-blue-600">
                  {hotelInfo.score}
                  <span className="text-xs ml-0.5 font-bold">分</span>
                </span>
                <span className="text-sm font-bold text-blue-800">
                  {hotelInfo.rating}
                </span>
                <span className="text-xs text-gray-400">
                  "{hotelInfo.commentCount}条"
                </span>
              </div>
              <Icons.RightOutlined
                style={{ fontSize: "12px", color: "#60A5FA" }}
              />
            </div>

            {hotelInfo.bestComment && (
              <div className="flex gap-1.5 items-start">
                <Icons.MessageFilled className="text-blue-200 text-xs mt-1" />
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 italic">
                  “{hotelInfo.bestComment}”
                </p>
              </div>
            )}
          </div>

          {/* 位置卡片 */}
          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl active:bg-gray-100 transition-colors">
            <div className="flex flex-col flex-1 pr-4 border-r border-gray-200 min-w-0">
              <span className="text-sm font-bold text-gray-800 truncate flex flex-start">
                {hotelInfo.address}
              </span>
              <div className="flex items-center gap-1 mt-1">
                <Icons.CompassOutlined className="text-xs text-gray-400" />
                <span className="text-xs text-gray-500">
                  {hotelInfo.distanceInfo}
                </span>
              </div>
            </div>

            <button
              onClick={() => console.log("导航，还没写")}
              className="flex flex-col items-center justify-center pl-4 gap-1 active:opacity-60"
            >
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center">
                <Icons.EnvironmentFilled className="text-blue-500 text-xl" />
              </div>
              <span className="text-[10px] text-blue-600 font-bold">地图</span>
            </button>
          </div>
        </div>

        <div className="bg-white px-4 py-3 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.05)]">
          {/* 日期 */}
          <div className="flex items-center rounded-xl p-1 transition-colors active:bg-gray-100 overflow-hidden">
            <HotelDatePicker
              passDate={passDate}
              placeholder={checkTime}
              className="w-full bg-transparent border-none p-0 font-bold text-gray-800"
            />
          </div>

          {/* tag */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {hotelInfo.tags.map((tag) => {
              const isSelected = tagOfDetail2.includes(tag);
              return (
                <CheckableTag
                  key={tag}
                  checked={isSelected}
                  onChange={(checked) => {
                    const updatedTags = checked
                      ? [...tagOfDetail2, tag]
                      : tagOfDetail2.filter((t) => t !== tag);
                    setTags2(updatedTags);
                  }}
                  className={`
            m-0 px-3 py-1 rounded-full text-xs transition-all border
            ${
              isSelected
                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
            }
          `}
                >
                  {tag}
                </CheckableTag>
              );
            })}
          </div>
        </div>
        {/* 房型 */}
        <div ref={typesListRef} className="flex flex-col gap-3 p-2">
          {hotelInfo.roomTypes.map((item) => {
            return (
              <div
                key={item.name}
                className="flex bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-3 items-center gap-3"
              >
                {/* 左侧图片 */}
                <div className="w-20 h-20 shrink-0">
                  <img
                    src={item.img}
                    className="w-full h-full object-cover rounded-lg"
                    alt={item.name}
                  />
                </div>

                {/* 中间文本 */}
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-bold text-gray-800 truncate flex justify-start">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-500 mt-1 line-clamp-2 flex justify-start">
                    {item.specs}
                  </span>
                </div>

                {/* 右侧按钮 */}
                <div className="flex flex-col items-center pl-3 border-l border-gray-100">
                  <Button
                    type="text"
                    onClick={() => openRoomDetailDrawer(item)}
                    className="h-auto flex flex-col items-center p-0 hover:bg-transparent"
                  >
                    <Icons.ArrowUpOutlined className="text-blue-500 text-base" />
                    <span className="text-[10px] text-blue-500 mt-1">详情</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 价格和按钮 */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 px-4 py-2 pb-safe z-50 flex items-center justify-between">
          {/* 咨询和收藏 */}
          <div className="flex gap-4">
            <Button
              type="text"
              onClick={openHotelTelDrawer}
              className="h-auto p-0 flex flex-col items-center hover:bg-transparent"
            >
              <Icons.MessageOutlined className="text-xl text-gray-700" />
              <span className="text-[10px] text-gray-500 mt-0.5">问酒店</span>
            </Button>

            <Button
              type="text"
              className="h-auto p-0 flex flex-col items-center hover:bg-transparent"
              onClick={collectHotel}
            >
              <Icons.StarOutlined className="text-xl text-gray-700" />
              <span className="text-[10px] text-gray-500 mt-0.5">收藏</span>
            </Button>
          </div>

          {/* 价格和动作 */}
          <div className="flex items-center gap-4">
            {/* 价格 */}
            <div className="flex flex-col items-end">
              <div className="text-orange-600">
                <span className="text-xs font-bold">¥</span>
                <span className="text-2xl font-bold">{hotelInfo.price}</span>
                <span className="text-xs text-gray-400 ml-0.5 font-normal">
                  起
                </span>
              </div>
            </div>

            {/* 按钮 */}
            <Button
              type="primary"
              danger
              size="large"
              onClick={scrollToTypes}
              className="rounded-full px-8 font-bold h-11 shadow-lg shadow-orange-200"
            >
              查看房型
            </Button>
          </div>
        </div>
      </div>
      <RoomDetailDrawer
        visible={roomDetailDrawerVisible}
        onClose={() => closeRoomDetailDrawer()}
        data={roomDetailDrawerData}
      />
      <HotelTelDrawer 
        visible={hotelTelDrawerVisible}
        onClose={() => closeHotelTelDrawer()}
        data={hotelTelDrawerData}
      />
    </div>
  );
}

export default HotelDetail;
