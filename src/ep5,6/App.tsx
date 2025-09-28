import { Routes, Route } from "react-router";
import { useState } from "react";
import Login from "./Login";
import Account from "./Account";
import PrivateRouter from "./PrivateRouter";

function App() {
  const [isAuth, setIsAuth] = useState<boolean>(false);

  return (
    <Routes>
      <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
      <Route element={<PrivateRouter isAuth={isAuth} />}>
        <Route path="/account" element={<Account />} />
      </Route>
    </Routes>
  );
}

export default App;
