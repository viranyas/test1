import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Food_manuList from "./pages/Food_manuList";
import InsertFood_manu from "./pages/InsertFood_manu";
import ManageFood_manu from "./pages/ManageFood_manu";

function App() {

  return (
    <div style={{ padding: "1rem" }}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food_manuListpage" element={<Food_manuList />} />
        <Route path="/insertfood_manupage" element={<InsertFood_manu />} />
        <Route path="/managefood_manupage" element={<ManageFood_manu />} />
      </Routes>
    </div>
  );
}

export default App;