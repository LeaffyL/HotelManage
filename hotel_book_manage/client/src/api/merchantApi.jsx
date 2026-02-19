import request from "./request"; 
import { message } from "antd";

const handleError = (error, msg) => {
    console.error(`${msg}:`, error);
    const errorMsg = error.response?.data?.message || msg;
    message.error(errorMsg);
    throw error;
}

const merchantApi = {
    hotels: async () => {
        try {
            const res = await request.get("/merchant/hotels");
            return res;
        } catch (error) { handleError(error, "获取酒店列表失败"); }
    },
    

    rooms: async (hotelId) => {
        try {
            const res = await request.get(`/merchant/rooms?hotelId=${hotelId}`);
            return res;
        } catch (error) { handleError(error, "获取房型信息失败"); }
    },


    addhotel: async (formData) => {
        return request.post('/merchant/addhotel', formData);
    },
    updatehotel: async (formData) => {
        return request.patch('/merchant/updatehotel', formData);
    },
    addroom: async (formData) => {
        return request.post('/merchant/addroom', formData);
    },
    updateroom: async (formData) => {
        return request.patch('/merchant/updateroom', formData);
    },
    deleteroom: async (roomId) => {
        return request.delete(`/merchant/deleteroom?roomId=${roomId}`);
    }
};

export default merchantApi;