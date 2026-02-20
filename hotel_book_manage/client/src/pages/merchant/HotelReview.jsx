import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Form,
  Input,
  message,
  Table,
  Select,
  Drawer,
  InputNumber,
  Space,
  Tag,
  Rate,
  Upload,
  Popconfirm,
  Image,
} from "antd";
import {
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import merchantApi from "../../api/merchantApi";

const BASE_URL = "http://localhost:3000";

function HotelReview() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);

  const [hotelEditVisible, setHotelEditVisible] = useState(false);
  const [roomDetailVisible, setRoomDetailVisible] = useState(false);
  const [roomEditVisible, setRoomEditVisible] = useState(false);

  const [currentHotel, setCurrentHotel] = useState(null);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [roomList, setRoomList] = useState([]);

  const [isAddMode, setIsAddMode] = useState(false);

  const [fileList, setFileList] = useState([]);
  const [deletedImageIds, setDeletedImageIds] = useState([]);

  const [hotelForm] = Form.useForm();
  const [roomForm] = Form.useForm();

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const res = await merchantApi.hotels();
      if (res.success) setHotels(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const openAddHotel = () => {
    setIsAddMode(true);
    setCurrentHotel(null);
    hotelForm.resetFields();
    setFileList([]);
    setHotelEditVisible(true);
  };

  const onFinishHotel = async (values) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("stars", values.stars);
    formData.append("rating", values.rating);
    formData.append("location", values.location);

    const tagsString = values.tags ? values.tags.join(",") : "";
    formData.append("tags", tagsString);

    if (fileList.length > 0 && fileList[0].originFileObj) {
      formData.append("pics", fileList[0].originFileObj);
    }

    try {
      if (isAddMode) {
        await merchantApi.addhotel(formData);
        message.success("酒店创建成功");
      } else {
        formData.append("hotelId", currentHotel.id);
        await merchantApi.updatehotel(formData);
        message.success("酒店更新成功");
      }
      setHotelEditVisible(false);
      fetchHotels();
    } catch (err) {}
  };

  const showRooms = async (hotel) => {
    setCurrentHotel(hotel);
    try {
      const res = await merchantApi.rooms(hotel.id);
      if (res.success) {
        setRoomList(res.data);
        setRoomDetailVisible(true);
      }
    } catch (err) {}
  };

  const handleDeleteRoom = async (roomId) => {
    try {
      await merchantApi.deleteroom(roomId);
      message.success("房型及关联图片已彻底删除");
      showRooms(currentHotel);
    } catch (err) {}
  };

  const openAddRoom = () => {
    setIsAddMode(true);
    setCurrentRoom(null);
    roomForm.resetFields();
    setFileList([]);
    setDeletedImageIds([]);
    setRoomDetailVisible(false);
    setRoomEditVisible(true);
  };

  const handleEditRoom = (room) => {
    setIsAddMode(false);
    setCurrentRoom(room);
    setDeletedImageIds([]);

    const initialFileList = room.images
      ? room.images.map((img) => ({
          uid: img.id,
          name: "image.png",
          status: "done",
          url: `${BASE_URL}${img.url}`,
          dbId: img.id,
        }))
      : [];

    setFileList(initialFileList);

    roomForm.setFieldsValue({
      roomName: room.room_name,
      price: room.price,
    });

    setRoomDetailVisible(false);
    setRoomEditVisible(true);
  };

  const onFinishRoom = async (values) => {
    console.log("提交按钮触发成功！数据为:", values);
    const formData = new FormData();
    formData.append("roomName", values.roomName);
    formData.append("price", values.price);
    formData.append("hotelId", currentHotel.id);

    fileList.forEach((file) => {
      if (file.originFileObj) {
        formData.append("pics", file.originFileObj);
      }
    });
    try {
      if (isAddMode) {
        await merchantApi.addroom(formData);
        message.success("房型添加成功");
      } else {
        formData.append("roomId", currentRoom.id);

        if (deletedImageIds.length > 0) {
          formData.append("deleteImageIds", JSON.stringify(deletedImageIds));
        }
        await merchantApi.updateroom(formData);
        message.success("房型更新成功");
      }
      setRoomEditVisible(false);
      showRooms(currentHotel);
    } catch (err) {}
  };

  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const handleRemoveImage = (file) => {
    if (file.dbId) {
      setDeletedImageIds((prev) => [...prev, file.dbId]);
    }
    return true;
  };

  const columns = [
    { title: "酒店名称", dataIndex: "hotel_name" },
    {
      title: "星级",
      dataIndex: "star",
      render: (val) => <Rate disabled value={val} />,
    },
    { title: "位置", dataIndex: "address" },
    {
      title: "状态",
      dataIndex: "status",
      render: (s) => (
        <Tag color="blue">{s === "active" ? "营业中" : (s ===  "rejected" ? "已下线" : "审核中")}</Tag>
      ),
    },
    {
      title: "操作",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setIsAddMode(false);
              setCurrentHotel(record);
              setFileList(
                record.image
                  ? [
                      {
                        uid: "-1",
                        name: "cover.png",
                        status: "done",
                        url: `${BASE_URL}${record.image}`,
                      },
                    ]
                  : [],
              );
              hotelForm.setFieldsValue({
                name: record.hotel_name,
                stars: record.star,
                rating: record.rating,
                location: record.address,
                tags: record.tags ? record.tags.split(",") : [],
              });

              setHotelEditVisible(true);
            }}
          >
            编辑
          </Button>
          <Button
            type="primary"
            icon={<EyeOutlined />}
            onClick={() => showRooms(record)}
          >
            房型管理
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Card
        title="商户酒店管理"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddHotel}>
            新增酒店
          </Button>
        }
      >
        <Table
          columns={columns}
          dataSource={hotels}
          rowKey="id"
          loading={loading}
        />
      </Card>

      <Drawer
        title={isAddMode ? "新增酒店" : "编辑酒店"}
        open={hotelEditVisible}
        onClose={() => setHotelEditVisible(false)}
        size={500}
      >
        <Form layout="vertical" form={hotelForm} onFinish={onFinishHotel}>
          <Form.Item label="酒店名称" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="酒店封面">
            <Upload
              listType="picture-card"
              maxCount={1}
              fileList={fileList}
              onChange={handleUploadChange}
              beforeUpload={() => false}
            >
              {fileList.length < 1 && (
                <div>
                  <PlusOutlined />
                  <div>上传</div>
                </div>
              )}
            </Upload>
          </Form.Item>
          <Form.Item label="星级" name="stars">
            <Rate />
          </Form.Item>
          <Form.Item label="评分" name="rating">
            <InputNumber min={0} max={5} step={0.1} style={{ size: "100%" }} />
          </Form.Item>

          <Form.Item label="酒店标签" name="tags">
            <Select
              mode="tags"
              style={{ width: "100%" }}
              placeholder="输入后按回车添加标签"
              tokenSeparators={[",", "，"]}
              options={[
                { value: "免费WiFi", label: "免费WiFi" },
                { value: "近地铁", label: "近地铁" },
                { value: "含早", label: "含早" },
                { value: "免费停车", label: "免费停车" },
              ]}
            />
          </Form.Item>

          <Form.Item label="位置" name="location">
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            提交
          </Button>
        </Form>
      </Drawer>

      <Drawer
        title={`${currentHotel?.name || ""} - 房型列表`}
        open={roomDetailVisible}
        onClose={() => setRoomDetailVisible(false)}
        size={600}
      >
        <Button
          type="dashed"
          block
          icon={<PlusOutlined />}
          style={{ marginBottom: 16 }}
          onClick={openAddRoom}
        >
          添加新房型
        </Button>
        {roomList.map((room) => (
          <Card
            key={room.id}
            style={{ marginBottom: 16 }}
            size="small"
            actions={[
              <Button
                type="link"
                icon={<EditOutlined />}
                onClick={() => handleEditRoom(room)}
              >
                编辑
              </Button>,
              <Popconfirm
                title="确定删除该房型吗？"
                onConfirm={() => handleDeleteRoom(room.id)}
              >
                <Button type="link" danger icon={<DeleteOutlined />}>
                  删除
                </Button>
              </Popconfirm>,
            ]}
          >
            <div style={{ display: "flex", gap: "15px" }}>
              {room.images && room.images.length > 0 ? (
                <Image width={100} src={`${BASE_URL}${room.images[0].url}`} />
              ) : (
                <div
                  style={{
                    width: 100,
                    height: 100,
                    background: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  无图
                </div>
              )}
              <div>
                <h3 className="font-bold text-lg">{room.room_name}</h3>
                <p className="text-red-500 font-bold text-xl">¥ {room.price}</p>
              </div>
            </div>
          </Card>
        ))}
      </Drawer>

      <Drawer
        title={isAddMode ? "新增房型" : "编辑房型"}
        open={roomEditVisible}
        onClose={() => {
          setRoomEditVisible(false);
          setRoomDetailVisible(true);
        }}
        size={500}
      >
        <Form layout="vertical" form={roomForm} onFinish={onFinishRoom}>
          <Form.Item
            label="房型名称"
            name="roomName"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="价格" name="price" rules={[{ required: true }]}>
            <InputNumber style={{ width: "100%" }} prefix="¥" />
          </Form.Item>
          <Form.Item label="房型图片组">
            <Upload
              listType="picture-card"
              multiple
              fileList={fileList}
              onChange={handleUploadChange}
              onRemove={handleRemoveImage}
              beforeUpload={() => false}
            >
              <div>
                <PlusOutlined />
                <div>上传图片</div>
              </div>
            </Upload>
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            {isAddMode ? "立即创建" : "保存修改"}
          </Button>
        </Form>
      </Drawer>
    </div>
  );
}

export default HotelReview;
