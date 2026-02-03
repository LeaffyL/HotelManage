import { useLocation } from "react-router-dom";
import { useState } from "react";
import HotelDatePicker from "./datepicker";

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

function HotelDetail({}) {
  const location = useLocation();
  const { hotelInfo, checkTime } = location.state;
  const [tagOfDetail1, setTags1] = useState([]);
  const [tagOfDetail2, setTags2] = useState([]);
  const passDate = () => {};
  const mapButton = () => {
    console.log("还没写,点了也没用");
  };
  return (
    <div
      id="scrollableDiv"
      style={{ flex: "1", overflow: "auto", position: "relative" }}
    >
      <div className="sticky top-0 z-50 flex items-center justify-between px-2 py-1 bg-white/70 backdrop-blur-md border-b border-gray-100">
        {/* 箭头和标题 */}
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
      <div className="relative flex justify-center w-full">
        <img className="mx-auto" src={hotelInfo.image} />
        <div className="absolute bottom-6 left-4 flex gap-2">
          {hotelInfo.tags.map((tag) => (
            <CheckableTag
              key={tag}
              checked={tagOfDetail1.includes(tag)}
              onChange={(checked) => {
                const updedateTags = checked
                  ? [...tagOfDetail1, tag]
                  : tagOfDetail1.filter((t) => t !== tag);
                setTags1([...updedateTags]);
              }}
              className={`border ${tagOfDetail1.includes(tag) ? "" : "border-gray-200"} rounded-md px-3 py-1 transition-all`}
            >
              {tag}
            </CheckableTag>
          ))}
        </div>
      </div>

      <div>
        {/* 整个下面的内容 */}

        <div>
          {/* 这里是小标签栏 */}

          {/* 这里是名称加星级以及排名 */}
          <div className="flex flex-col items-start">
            <div className="flex gap-2">
              <h1>{hotelInfo.name}</h1>

              <div>{"★".repeat(hotelInfo.star)}</div>
            </div>
            <div>{hotelInfo.rankInfo}</div>
          </div>

          {/* 基础设施标签 */}
          <div className="flex gap-2.5 overflow-x-auto">
            {hotelInfo.facilities.map((item, index) => {
              const IconComponent = IconMap[item.icon];
              return (
                <div key={index} className="flex flex-col items-center">
                  {IconComponent && (
                    <IconComponent style={{ fontSize: "20px" }} />
                  )}
                  <span className="text-[10px]">{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* 评价和位置 */}

          <div className="flex">
            {/* score，rating，commentcount，arrow */}

            <div className="flex flex-col gap-2 bg-blue-50/40 p-3 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-blue-600">
                    {hotelInfo.score}
                    <span className="text-sm ml-0.5">分</span>
                  </span>
                  <span className="text-sm font-bold text-gray-800">
                    {hotelInfo.rating}
                  </span>
                  <span className="text-xs text-gray-400">
                    {hotelInfo.commentCount}条
                  </span>
                </div>

                <Button
                  type="text"
                  size="small"
                  icon={
                    <Icons.RightOutlined
                      style={{ fontSize: "12px", color: "#999" }}
                    />
                  }
                  onClick={() => console.log("评论功能还没写")}
                  className="p-0 h-auto"
                />
              </div>

              {/* 精选评论 */}
              {hotelInfo.bestComment && (
                <div className="relative">
                  <div className="text-xs text-gray-600 leading-relaxed line-clamp-2 italic flex jusitify-start">
                    {hotelInfo.bestComment}
                  </div>
                </div>
              )}
            </div>

            {/* 接下来是位置和地图按钮 */}

            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl mt-2">
              {/* 地址信息 */}

              <div className="flex flex-col flex-1 pr-4 border-r border-gray-200">
                {/* 地址 */}
                <span className="text-sm font-medium text-gray-800 line-clamp-1">
                  {hotelInfo.address}
                </span>

                {/* 距离 */}
                <span className="text-xs text-gray-500 mt-1">
                  {hotelInfo.distanceInfo}
                </span>
              </div>

              {/* 地图button */}
              <Button
                type="text"
                onClick={() => console.log("依旧没写")}
                className="flex flex-col items-center h-auto p-0 ml-4 hover:bg-transparent"
              >
                <Icons.EnvironmentOutlined className="text-blue-500 text-xl" />
                <span className="text-[10px] text-blue-500 mt-0.5">
                  地图/导航
                </span>
              </Button>
            </div>
          </div>
        </div>

        <div>
          <HotelDatePicker
            passDate={passDate} /*这里的passDate用来占位*/
            placeholder={checkTime}
          />
          <div className="flex justify-start">
            {hotelInfo.tags.map((tag) => (
              <CheckableTag
                key={tag}
                checked={tagOfDetail2.includes(tag)}
                onChange={(checked) => {
                  const updedateTags = checked
                    ? [...tagOfDetail2, tag]
                    : tagOfDetail2.filter((t) => t !== tag);
                  setTags2(updedateTags);
                }}
              >
                {tag}
              </CheckableTag>
            ))}
          </div>
        </div>
        <div>
          展示一个经典房型，一个图片加上描述，右边的箭头点击弹出具体的购买事项
        </div>

        <div>
          最下面是固定的一栏，显示价格和查看房型按钮，点击展开抽屉，左边有一个问酒店的图标，点击弹出显示联系方法的抽屉
        </div>
      </div>
    </div>
  );
}

export default HotelDetail;
