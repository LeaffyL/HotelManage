// 酒店列表

import { Link, useLocation, useNavigate } from "react-router-dom";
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
const { CheckableTag } = Tag;

import InfiniteScroll from "react-infinite-scroll-component";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

const { Text } = Typography;

import {
  SearchOutlined,
  EnvironmentOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";

const Tags = [
  "免费取消",
  "含早餐",
  "近地铁",
  "点评高",
  "免费停车场",
  "上海浦东机场",
  "上海虹桥国际机场",
];

const generateHotels = (page, pageSize = 10) => {
  const startId = (page - 1) * pageSize;
  const tagPool = [
    "近地铁",
    "网红打卡",
    "免费停车场",
    "江景房",
    "含早餐",
    "健身房",
    "行政酒廊",
  ];
  const locationPool = [
    "黄浦区 | 外滩核心区",
    "静安区 | 南京西路",
    "浦东新区 | 陆家嘴",
    "徐汇区 | 徐家汇",
  ];
  const ratingPool = ["超棒", "很好", "极佳", "完美"];

  return Array.from({ length: pageSize }, (_, index) => {
    const id = startId + index + 1;
    const randomScore = (Math.random() * 1 + 4).toFixed(1);

    return {
      id: id,
      name: `上海${["半岛", "香格里拉", "喜来登", "安缦", "璞丽"][id % 5]}尊享酒店`,
      star: 5,
      location: locationPool[id % locationPool.length],
      tags: tagPool
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 3) + 2),
      rating: ratingPool[Math.floor(Math.random() * ratingPool.length)],
      score: parseFloat(randomScore),
      commentCount: Math.floor(Math.random() * 2000) + 500,
      collectCount: Math.floor(Math.random() * 5000) + 1000,
      price: Math.floor(Math.random() * 1000) + 800,
      discount: id % 3 === 0 ? "连住2晚8折" : "限时立减￥100",
      image: `https://picsum.photos/400/300?random=${id}`,
    };
  });
};

function HotelList() {
  const navigate = useNavigate();
  const searchPara = useLocation();
  const [tags, setTags] = useState([]);
  const [laoding, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasmore, setHasmore] = useState(true);

  const loadHotelData = () => {
    if (laoding) return;
    setLoading(true);
    setTimeout(() => {
      const newData = generateHotels(page);
      setData([...data, ...newData]);
      setPage(page + 1);
      setLoading(false);
      if (page >= 5) {
        setHasmore(false);
      }
    }, 1000);
  };

  useEffect(() => {
    loadHotelData();
  }, []);
  //   目前这些查询参数还不知道该怎么用，不太明白明明可以在列表页添加查询参数，为什么还要用查询页的参数
  const {
    startAndEnd,
    selectedTag,
    address,
    loctionBrandHotel,
    quickTags,
    price,
  } = searchPara.state || {};
  const nights =
    startAndEnd.start && startAndEnd.end
      ? dayjs(startAndEnd.end).diff(dayjs(startAndEnd.start), "day")
      : 0;
  const [lbh, setLbh] = useState("");
  const lbhChange = (e) => setLbh(e.target.value);
  return (
    <div
      style={{
        height: "76vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* 最上面的一栏 */}
      <Flex align="center" gap="middle" style={{ marginBottom: 20 }}>
        {/* 返回按钮 */}

        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        />
        {/* 日期和入住天数 */}
        <Flex vertical gap={4}>
          <Tag color="blue" style={{ margin: 0, textAlign: "center" }}>
            入住 {startAndEnd.start}
          </Tag>
          <Tag color="orange" style={{ margin: 0, textAlign: "center" }}>
            离店 {startAndEnd.end}
          </Tag>
        </Flex>

        <div style={{ marginLeft: 8 }}>
          <Text strong style={{ fontSize: 16 }}>
            共 {nights} 晚
          </Text>
        </div>

        <div className="flex-1">
          <Input
            size="large"
            placeholder="位置/品牌/酒店"
            prefix={<SearchOutlined />}
            onChange={lbhChange}
            variant="filled"
            className="rounded-lg"
          />
        </div>

        {/* 目前没有申请api，所以无法使用该功能 */}

        <Space>
          <EnvironmentOutlined style={{ color: "#1677ff" }} />
          <Text type="secondary">地图</Text>
        </Space>
      </Flex>

      {/* 欢迎度排序，位置距离，价格星级一栏 */}

      <Flex align="center" gap="middle" style={{ marginBottom: 20 }}>
        <Select
          style={{ flex: 1 }}
          placeholder="欢迎度排序"
          options={[
            { value: "1", label: "是" },
            { value: "2", label: "否" },
          ]}
        />
        <Select
          style={{ flex: 1 }}
          placeholder="位置距离"
          options={[
            { value: "1", label: "五百米之内" },
            { value: "2", label: "一公里之内" },
            { value: "3", label: "两公里之内" },
            { value: "4", label: "两公里之外" },
          ]}
        />
        <Select
          style={{ flex: 1 }}
          placeholder="星级"
          options={[
            { value: "3", label: "三星级/舒适" },
            { value: "4", label: "四星级/高档" },
            { value: "5", label: "五星级/豪华" },
          ]}
        />
        <Select
          style={{ flex: 1 }}
          placeholder="价格"
          options={[
            { value: "1", label: "两百元之内" },
            { value: "2", label: "五百元之内" },
            { value: "3", label: "七百元之内" },
            { value: "4", label: "七百元以上" },
          ]}
        />
      </Flex>

      {/* 标签行 */}
      <Flex
        align="center"
        gap="middle"
        justify="start"
        style={{ marginBottom: 20 }}
      >
        <div className="text-gray-400 text-sm mb-1">
          快捷筛选：
          <Space size={[0, 8]} wrap>
            {Tags.map((tag) => (
              <CheckableTag
                key={tag}
                checked={tags.includes(tag)}
                onChange={(checked) => {
                  const updatedQuickTags = checked
                    ? [...tags, tag]
                    : tags.filter((t) => t !== tag);
                  setTags(updatedQuickTags);
                }}
                className={`border ${Tags.includes(tag) ? "" : "border-gray-200"} rounded-md px-3 py-1 transition-all`}
              >
                {tag}
              </CheckableTag>
            ))}
          </Space>
        </div>
      </Flex>

      <div
        id="scrollableDiv"
        style={{ flex: "1", overflow: "auto", padding: "0 12px" }}
      >
        <InfiniteScroll
          dataLength={data.length}
          hasmore={hasmore}
          next={loadHotelData}
          loader={<Skeleton active avatar paragraph={{ rows: 2 }} />}
          endMessage={<Divider plain> 再划也不会有了 </Divider>}
          scrollableTarget="scrollableDiv"
        >
          <Flex vertical gap="middle">
            {data.map((item) => (
              <div
                key={item.id}
                className="mb-4 p-4 border rounded-lg bg-white shadow-sm"
              >
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-blue-500">￥{item.price}</p>
              </div>
            ))}
          </Flex>
        </InfiniteScroll>
      </div>
    </div>
  );
}

export default HotelList;
