import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/Layout";
import UploadScreen from "./pages/UploadScreen";
import ProcessScreen from "./pages/ProcessScreen";
import ErrorScreen from "./pages/ErrorScreen";
import LoginScreen from "./pages/LoginScreen";
import "./App.css";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/upload" element={<UploadScreen />} />
          <Route path="/process" element={<ProcessScreen />} />
          <Route path="/errors" element={<ErrorScreen />} />
          <Route path="/login" element={<LoginScreen />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
