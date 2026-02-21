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
import { pinyin } from "pinyin-pro";

const { Text } = Typography;

import {
  SearchOutlined,
  EnvironmentOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import HotelCard from "../../components/HotelCard";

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

  const tagPool = ["近地铁", "网红打卡", "免费停车场", "江景房", "含早餐", "健身房", "行政酒廊"];
  const locationPool = ["黄浦区 | 外滩核心区", "静安区 | 南京西路", "浦东新区 | 陆家嘴", "徐汇区 | 徐家汇"];
  const ratingPool = ["超棒", "很好", "极佳", "完美"];

  return Array.from({ length: pageSize }, (_, index) => {
    const id = startId + index + 1;
    const randomScore = (Math.random() * 1 + 4).toFixed(1);

    return {
      id: id,
      name: `上海${["半岛", "香格里拉", "喜来登", "安缦", "璞丽"][id % 5]}尊享酒店`,
      star: Math.floor(Math.random() * 5) + 1,
      location: locationPool[id % locationPool.length],
      tags: tagPool.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 2),
      rating: ratingPool[Math.floor(Math.random() * ratingPool.length)],
      score: parseFloat(randomScore),
      commentCount: Math.floor(Math.random() * 2000) + 500,
      collectCount: Math.floor(Math.random() * 5000) + 1000,
      price: Math.floor(Math.random() * 1000) + 800,
      discount: id % 3 === 0 ? "连住2晚8折" : "限时立减￥100",
      image: `https://picsum.photos/400/300?random=${id}`,
     
      album: Array.from({ length: 5 }, (_, i) => `https://picsum.photos/600/400?random=${id}-${i}`),

      rankInfo: `上海美景酒店榜 No.${id % 20 + 1}`,

      facilities: [
        { icon: "ApartmentOutlined", label: "2020年开业" },
        { icon: "ShopOutlined", label: "新中式风" },
        { icon: "CarOutlined", label: "免费停车场" },
        { icon: "CoffeeOutlined", label: "含早餐" }
      ],

      address: `浦东新区浦明路${id * 10}号`,
      distanceInfo: `距塘桥地铁站步行约${(Math.random() * 2).toFixed(1)}公里`,

      bestComment: "“中式风格装修，舒适安逸，服务态度非常好”",

      roomTypes: [
        {
          id:1,
          name: "经典双床房",
          specs: "2张1.2米单人床 | 40m² | 2人入住",
          floor: "5-15层",
          price: Math.floor(Math.random() * 200) + 900,
          img: `https://picsum.photos/200/200?random=room1-${id}`
        },
        {
          id:2,
          name: "行政大床房",
          specs: "1张1.8米大床 | 55m² | 2人入住",
          floor: "16-25层",
          price: Math.floor(Math.random() * 300) + 1200,
          img: `https://picsum.photos/200/200?random=room2-${id}`
        }
      ]
    };
  });
};

function HotelList() {
  const navigate = useNavigate();
  const searchPara = useLocation();
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasmore, setHasmore] = useState(true);

  const routeState = searchPara.state || {};

  const loadHotelData = () => {
    if (loading) return;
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
  // 搜索/查询参数（若从路由传入则使用路由值）
  const {
    startAndEnd = { start: '', end: '' },
    selectedTag,
    address,
    loctionBrandHotel,
    quickTags,
    price,
    stars: starsFromRoute,
  } = routeState || {};

  const nights =
    startAndEnd && startAndEnd.start && startAndEnd.end
      ? dayjs(startAndEnd.end).diff(dayjs(startAndEnd.start), "day")
      : 0;
  const addressText = Array.isArray(address)
    ? (address[0] || "")
    : String(address ?? "").trim();
  const displayAddress = addressText ? addressText : "全国";
  const [lbh, setLbh] = useState(loctionBrandHotel || "");
  const [tagsInitialized, setTagsInitialized] = useState(false);
  useEffect(() => {
    if (tagsInitialized) return;
    if (Array.isArray(quickTags) && quickTags.length > 0) {
      setTags(quickTags);
    }
    setTagsInitialized(true);
  }, [quickTags, tagsInitialized]);
  const [starFilter, setStarFilter] = useState(starsFromRoute || []);
  const [priceFilter, setPriceFilter] = useState(price || "");
  const lbhChange = (e) => setLbh(e.target.value);
  const starOptions = [1, 2, 3, 4, 5].map((s) => ({ label: `${s}星`, value: s }));
  const budgetMax = priceFilter !== "" ? Number(priceFilter) : null;
  const lbhKeyword = String(lbh ?? "").trim().toLowerCase();
  const filteredData = data.filter((item) => {
    if (tags.length && !tags.every((tag) => item.tags?.includes(tag))) return false;
    if (starFilter.length && !starFilter.includes(item.star)) return false;
    if (budgetMax !== null && !Number.isNaN(budgetMax) && item.price > budgetMax) return false;
    if (lbhKeyword) {
      const name = String(item.name ?? "");
      const nameLower = name.toLowerCase();
      const namePinyin = pinyin(name, { toneType: "none", type: "array" }).join("");
      const nameInitials = pinyin(name, { toneType: "none", pattern: "initial", type: "array" }).join("");
      if (
        !nameLower.includes(lbhKeyword) &&
        !namePinyin.includes(lbhKeyword) &&
        !nameInitials.includes(lbhKeyword)
      ) {
        return false;
      }
    }
    return true;
  });
  return (
    <div
      style={{
        height: "76vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* 搜索摘要（来自 Home 提交的查询条件） */}
      {(address || (startAndEnd && startAndEnd.start)) && (
        <div style={{ padding: '8px 12px' }}>
          <Text>
            地区：{displayAddress} {" "}
            {routeState && routeState.startAndEnd && routeState.startAndEnd.start ? `，日期：${routeState.startAndEnd.start} 至 ${routeState.startAndEnd.end}` : ''}
            {routeState && routeState.name ? `，关键字：${routeState.name}` : ''}
            
          </Text>
        </div>
      )}
      {/* 移动端搜索头已迁移到首页(Home)，此处不再渲染相关控件 */}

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
            { value: "0", label: "无限制" },
            { value: "1", label: "五百米之内" },
            { value: "2", label: "一公里之内" },
            { value: "3", label: "两公里之内" },
            { value: "4", label: "两公里之外" },
          ]}
        />
        <Select
          style={{ flex: 1.3 }}
          placeholder="星级"
          mode="multiple"
          allowClear
          value={starFilter}
          onChange={(values) => setStarFilter(values)}
          options={starOptions}
        />
        <Input
          style={{ flex: 0.7 }}
          type="number"
          prefix="￥"
          placeholder="预算上限"
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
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

      {/* 列表项 */}

      <div
        id="scrollableDiv"
        style={{ flex: "1", overflow: "auto", padding: "0 12px" }}
      >
        {filteredData.length === 0 ? (
          <div style={{ padding: "24px 0", textAlign: "center" }}>
            <Text type="secondary">
              {lbhKeyword
                ? `没有搜到名称为“${lbhKeyword}”的酒店`
                : "没有符合条件的酒店"}
            </Text>
          </div>
        ) : (
          <InfiniteScroll
            dataLength={data.length}
            hasMore={hasmore}
            next={loadHotelData}
            loader={<Skeleton active avatar paragraph={{ rows: 2 }} />}
            scrollableTarget="scrollableDiv"
          >
            <Flex vertical gap="middle">
              {filteredData.map((item) => (
                <Link
                  key={item.id}
                  to="/HotelDetail"
                  state={{
                    hotelInfo: item,
                    checkTime: startAndEnd
                  }}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "block",
                    width: "100%",
                  }}
                >
                  <HotelCard item={item} />
                </Link>
              ))}
            </Flex>
          </InfiniteScroll>
        )}
      </div>
    </div>
  );
}

export default HotelList;
