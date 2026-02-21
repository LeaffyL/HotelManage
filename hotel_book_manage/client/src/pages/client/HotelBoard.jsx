//酒店信息的录入，编辑

import { Link, useNavigate} from "react-router-dom";
import { Tag, Button, Card, Space, Input, Select } from "antd";
import { SearchOutlined, AimOutlined } from "@ant-design/icons";
import { useState } from "react";
import AddrssSelect from "../../components/addressSelect";
import HotelDatePicker from "../../components/datepicker";


const { CheckableTag } = Tag;
const categories = ["国内", "海外", "钟点房", "民宿"];
const Tags = [
  "免费取消",
  "含早餐",
  "近地铁",
  "点评高",
  "免费停车场",
  "上海浦东机场",
  "上海虹桥国际机场",
];
function HotelBoard() {
  const navigate = useNavigate();
  const [selectedTag, setSelectedTag] = useState("国内");
  const [address, setAddress] = useState([]);
  const [lbh, setLbh] = useState(""); //位置酒店品牌的查询输入
  const [price, setPrice] = useState(""); //价格的查询参数输入
  const [quickTags, setQuickTags] = useState([]); //快捷标签
  const [startAndEnd, setDates] = useState({});
  const [stars, setStars] = useState([]); // 星级多选
  const lbhChange = (e) => setLbh(e.target.value);

  const priceChange = (e) => setPrice(e.target.value);

  const recieveAddress = (data) => {
    // 提取级联选择的标签文本，保存为字符串方便路由传递
    const text = data && data.labels ? data.labels.join(' ') : '';
    setAddress(text);
  };

  const passDate = (values) =>{
        setDates({
        start: values[0],
        end: values[1]
      })
      console.log("传递成功")
  }

  const handleQuickTags = (tag, checked) => {
    const updatedQuickTags = checked
      ? [...quickTags, tag]
      : quickTags.filter((t) => t !== tag);
    setQuickTags(updatedQuickTags);
  };

  const starOptions = [1, 2, 3, 4, 5].map((s) => ({
    label: `${s}星`,
    value: s,
  }));

  return (
    //整个容器的div
    <div className="flex flex-col items-center py-8 bg-gray-50 min-h-screen px-4">

    {/* //开头的标题一行   */}
        <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl flex flex-col gap-5 mobile-scale">
        <Card>
          <div className="flex justify-between items-center w-full">
            <h1 className="m-0 text-lg font-bold">易宿酒店预订</h1>
            <Link to="/login" title="以商户或审核员身份登录">
              登录
            </Link>
          </div>
        </Card>
      </div>

      {/* 包裹了图片的div */}

      <div className="w-full max-w-md mb-6">
        <Link to="Details/">
          <img
            className="rounded-xl shadow-lg"
            src="https://picsum.photos/600/200"
            alt="酒店图片"
          />
        </Link>
      </div>

    {/* 图片下面的一整个部分的<div> */}

      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl flex flex-col gap-5 mobile-scale">
      
      {/* 国内海外这一类标签的div

        <div className="border-b pb-3">
          <Space size={16}>
            {categories.map((tag) => (
              <CheckableTag
                key={tag}
                checked={selectedTag === tag}
                onChange={(checked) => checked && setSelectedTag(tag)}
                className="text-base"
              >
                {tag}
              </CheckableTag>
            ))}
          </Space>
        </div> */}

            {/* 地址搜索栏定位的div */}

        <div className="flex items-center gap-3">
          <div className="w-1/4 sm:w-35">
            <AddrssSelect recieveAddress={recieveAddress} />
          </div>
          <div className="flex-1">
            <Input
              size="large"
              placeholder="位置/品牌/酒店名称"
              prefix={<SearchOutlined />}
              onChange={lbhChange}
              variant="filled"
              className="rounded-lg"
              style={{ padding: '12px 14px' }}
            />
          </div>
          <div
            className="p-2 cursor-pointer hover:bg-blue-50 rounded-full transition-colors"
            onClick={() => console.log("定位功能..., 骗你的根本没写")}
          >
            <AimOutlined style={{ fontSize: "20px", color: "#1890ff" }} />
          </div>
        </div>

            {/* 日期选择的div */}

        <div className="w-full">
          <HotelDatePicker passDate={passDate} placeholder={{}}/>
        </div>

            {/* 价格和星际筛选的div */}

        <div className="flex items-center gap-2 w-full">
          <Input
            type="number"
            prefix="￥"
            placeholder="预算上限"
            className="flex-1"
            style={{ height: "40px", borderRadius: "8px" }}
            onChange={priceChange}
          />

          <Select
            placeholder="星级要求"
            size="large"
            className="flex-1"
            mode="multiple"
            allowClear
            maxTagCount="responsive"
            dropdownMatchSelectWidth={false}
            value={stars}
            onChange={(values) => setStars(values)}
            options={starOptions}
          />
        </div>

            {/* 最下面一行的快捷标签 */}

        <div className="flex flex-wrap gap-2 py-3 border-t mt-2">
          <div className="text-gray-400 text-sm w-full mb-1">快捷筛选：</div>
          <Space size={[0, 8]} wrap>
            {Tags.map((tag) => (
              <CheckableTag
                key={tag}
                checked={quickTags.includes(tag)}
                onChange={(checked) => handleQuickTags(tag, checked)}
                className={`border ${quickTags.includes(tag) ? "" : "border-gray-200"} rounded-md px-3 py-1 transition-all`}
              >
                {tag}
              </CheckableTag>
            ))}
          </Space>
        </div>

            {/* 查询按钮 */}

        <Button
          type="primary"
          size="large"
          block
          className="h-12 text-lg font-bold rounded-lg mt-2"
          onClick={() => {
            console.log("最终提交数据:", {
              selectedTag,
              address,
              lbh,
              price,
              quickTags,
              stars,
            });
            navigate("/HotelList", {
              state: {
                selectedTag: selectedTag,
                address: address,
                loctionBrandHotel: lbh,
                quickTags: quickTags,
                startAndEnd: startAndEnd,
                stars: stars,
                price: price,
              },
            });
          }}
        >
          立即搜索
        </Button>
      </div>
    </div>
  );
}

export default HotelBoard;
