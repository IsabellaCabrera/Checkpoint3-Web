import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import Store from "./pages/Store"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          ></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/store" element={<Store />}></Route>
          <Route path="/logIn" element={<Login />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;