import axios from "./axios";

export const getFood_manus = async () => {

    const response = await axios.get("/food_manu");
    return response.data;
};

// InsertFood_manu()
export const insertFood_manu = async (food_manuData) => {
    try {
        const res = await axios.post("/food_manu", food_manuData); //  ใช้ path ตรง ๆ
        return res.data;
    } catch (err) {
        throw err;
    }
};

export const updateFood_manu = async (id, food_manuData) => {
    const res = await axios.put(`/food_manu/${id}`, food_manuData);
    return res.data;
};

export const deleteFood_manu = async (id) => {
    const res = await axios.delete(`/food_manu/${id}`);
    return res.data;
};


