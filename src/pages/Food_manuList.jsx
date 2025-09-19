import React, { useEffect, useState } from "react";
import { getFood_manus } from "../connectAPI/callFood_manu";

function Food_manuList() {
    const [Food_manus, setFood_manus] = useState([]);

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

    return (
        <div>
            <h2> รายการอาหาร </h2>
            {Food_manus.map((food_manu) => (
                <div key={food_manu.id}>
                    {food_manu.id} {food_manu.name} {food_manu.price}
                </div>

            ))}

        </div>
    );
}

export default Food_manuList;