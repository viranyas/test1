import { Link, useNavigate } from "react-router-dom";

function HomePage() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>ยินดีต้อนรับสู่หน้า HomePage</h1>
            <p>หน้านี้จะไม่แสดงเมนูนำทาง (nav)</p>

            {/* แบบลิงก์ */}
            <p>
                <Link to="/food_manuListpage">ไปที่หน้ารายการอาหาร</Link>
            </p>
            <p>
                <Link to="/insertfood_manupage">insert </Link>
            </p>

            {/* แบบปุ่มใช้ navigate */}
            <button onClick={() => navigate("/food_manuListpage")}>
                ไปหน้า Food_manuList (ด้วยปุ่ม)
            </button>
        </div>
    );
}

export default HomePage;