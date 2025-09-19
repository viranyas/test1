import '../App.css'
import React, { useState } from 'react';
import { insertFood_manu } from '../connectAPI/callFood_manu';
import { useNavigate } from 'react-router-dom';

function InsertFood_manu() {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState(''); // เพิ่ม state สำหรับ message
    const navigate = useNavigate();

    const handleSubmit = async () => {
        // สร้าง object food_manuData
        const food_manuData = {
            name: name,
            price: price
        };

        try {
            const data = await insertFood_manu(food_manuData); //  ส่ง food_manuData เข้าไป
            setMessage(data.message);
            navigate("/manageFood_manupage");
        } catch (err) {
            setMessage("เกิดข้อผิดพลาด: " + err.message);
        }
    };

    const handleCancel = () => {
        setName('');
        setPrice('');
    };

    return (
        <>
            <p>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="กรอกชื่ออาหาร"
                />
            </p>
            <p>
                <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="กรอกราคาอาหาร"
                />
            </p>
            <p>
                <button onClick={handleSubmit}>Submit</button>
                <button onClick={handleCancel}>Cancel</button>
            </p>
            {/* แสดงข้อความตอบกลับจาก API */}
            {message && <p>{message}</p>}
        </>
    );
}

export default InsertFood_manu;