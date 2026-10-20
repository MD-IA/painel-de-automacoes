import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminAutomacoes from "./pages/AdminAutomacoes";
import AdminProntuarios from "./pages/AdminProntuarios";
import Auth from "./pages/Auth";
import ContaAutomacoes from "./pages/ContaAutomacoes";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<Auth />} />
      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/admin/automacoes" element={<ProtectedRoute><AdminAutomacoes /></ProtectedRoute>} />
      <Route path="/admin/prontuarios" element={<ProtectedRoute><AdminProntuarios /></ProtectedRoute>} />
      <Route path="/automacoes/:contaId" element={<ContaAutomacoes />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
