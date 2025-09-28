import { Route, Routes } from "react-router";
import ProductDetail from "./ep1/ProductDetail";

function App() {
  return (
    <>
      <Routes>
          <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </>
  );
}

export default App;
