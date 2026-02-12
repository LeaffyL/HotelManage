import request from "./request";

const changeHotelState = async ({ id, state }) => {
  try {
    const res = await request.patch("/manage/change", { id, state });
    return {
      success: res.success || true,
      message: res.message || "操作成功",
    };
  } catch (error) {
    if (error.response) {
      return {
        success: error.response.data?.success || false,
        message: error.response.data?.message || "服务器业务逻辑错误",
        error: error.response.status,
      };
    } else if (error.request) {
      return { success: false, message: "无法连接到服务器，请检查网络" };
    } else {
      return { success: false, message: `前端逻辑错误: ${error.message}` };
    }
  }
};

const getHotelList = async () => {
  try {
    const res = await request.get("/manage/list");
    return {
      success: res.success || true,
      message: res.message || "操作成功",
      data: res.data,
    };
  } catch (error) {
    if (error.response) {
      return {
        success: error.response.data?.success || false,
        message: error.response.data?.message || "服务器业务逻辑错误",
        error: error.response.status,
      };
    } else if (error.request) {
      return { success: false, message: "无法连接到服务器，请检查网络" };
    } else {
      return { success: false, message: `前端逻辑错误: ${error.message}` };
    }
  }
};

const hotelapi = {
  changeHotelState,
  getHotelList,
};

export default hotelapi;
