import { Route, Routes } from "react-router";
import ProductDetail from "./ep1/ProductDetail";
// import Student from "./ep2/Student";
import Student from "./ep3,4/Student3";

function App() {
  return (
    <>
      <Routes>
          {/* <Route path="/product/:id" element={<ProductDetail />} /> */}

          {/* <Route path="/student/:name" element={<Student />} /> */}

          <Route path="/student" element={<Student />} />
      </Routes>
    </>
  );
}

export default App;
