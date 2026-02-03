import { useLocation } from "react-router-dom";
import { useState } from "react";

import {
  SearchOutlined,
  EnvironmentOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";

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
  const [tagOfDetail, setTags] = useState([]);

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
            icon={<ArrowLeftOutlined />}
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
            <EnvironmentOutlined style={{ fontSize: "18px" }} />
            <span style={{ fontSize: "10px" }}>地图</span>
          </Button>
        </div>
      </div>

      <div className="relative flex justify-center w-full">
        <img className="mx-auto" src={hotelInfo.image} />
        <div className="absolute bottom-6 left-4 flex gap-2">
          {hotelInfo.tags.map((tag) => (
            <CheckableTag
              key={tag}
              checked={tagOfDetail.includes(tag)}
              onChange={(checked) => {
                const updedateTags = checked
                  ? [...tagOfDetail, tag]
                  : tagOfDetail.filter((t) => t !== tag);
                setTags([...updedateTags]);
              }}
              className={`border ${tagOfDetail.includes(tag) ? "" : "border-gray-200"} rounded-md px-3 py-1 transition-all`}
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
          <>酒店名加星级</>
          <>tag和对应的小图标</>
          <>
            <>相关评价</>
            <>位置，右边有一个地图的按钮</>
          </>
        </div>
      </div>
      <div>
        <>时间标签，显示传进来的值最为初始值，并可以进行更改</>
        <>可以进行筛选房型的一些标签</>
      </div>
      <div>
        展示一个经典房型，一个图片加上描述，右边的箭头点击弹出具体的购买事项
      </div>

      <div>
        最下面是固定的一栏，显示价格和查看房型按钮，点击展开抽屉，左边有一个问酒店的图标，点击弹出显示联系方法的抽屉
      </div>
    </div>
  );
}

export default HotelDetail;
