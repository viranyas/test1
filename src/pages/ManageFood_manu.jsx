import React, { useEffect, useState } from "react";
import { getFood_manus, deleteFood_manu, updateFood_manu } from "../connectAPI/callFood_manu";

function ManageFood_manu() {
    const [food_manus, setFood_manus] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editPrice, setEditPrice] = useState("");

    const fetchFood_manus = async () => {
        try {
            const data = await getFood_manus();
            setFood_manus(data);
        } catch (err) {
            console.error("โหลดข้อมูลล้มเหลว:", err);
        }
    };

    useEffect(() => {
        fetchFood_manus();
    }, []);

    const handleDelete = async (id) => {
        console.log("ID:", id)
        await deleteFood_manu(id);
        fetchFood_manus();
    };

    const handleEdit = (food_manu) => {
        setEditId(food_manu.id);
        setEditName(food_manu.name);
        setEditPrice(food_manu.price);
    };

    const handleUpdate = async (id) => {
        console.log("handleUpdate ", id);
        await updateFood_manu(id, { name: editName, price: editPrice });
        setEditId(null);
        fetchFood_manus();
    };

    return (
        <div>
            <h2> รายการอาหาร </h2>
            <table border="1" cellPadding="8" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>name</th>
                        <th>price</th>
                        <th>การจัดการ</th>
                    </tr>
                </thead>
                <tbody>
                    {food_manus.map((food_manu) => (
                        <tr key={food_manu.id}>
                            {editId === food_manu.id ? (
                                <>
                                    <td>{food_manu.id}</td>
                                    <td>
                                        <input
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            value={editPrice}
                                            onChange={(e) => setEditPrice(e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <button onClick={() => handleUpdate(food_manu.id)}>บันทึก</button>
                                        <button onClick={() => setEditId(null)}>ยกเลิก</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{food_manu.id}</td>
                                    <td>{food_manu.name}</td>
                                    <td>{food_manu.price}</td>
                                    <td>
                                        <button onClick={() => handleEdit(food_manu)}>แก้ไข</button>
                                        <button onClick={() => handleDelete(food_manu.id)}>ลบ</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ManageFood_manu;