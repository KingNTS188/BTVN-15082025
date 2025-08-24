import logo from "./logo.svg";
import "./App.css";
import { Container, Typography } from "@mui/material";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <div className="App">
      <Router>
        <Container>
          <Typography variant="h4" sx={{ my: 3, textAlign: "center" }}>
            Fake Store
          </Typography>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </Container>
      </Router>
    </div>
  );
}

export default App;
