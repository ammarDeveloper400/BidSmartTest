import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OnBoarding from "./pages/onBoarding";
import SignIn from "./pages/Auth/signin";
import GuestLogin from "./pages/Auth/guest";
import PricingPlan from "./pages/plan";
// import Company from "./pages/company";
import ChatPage from "./pages/chat";
import IntialParsedData from "./components/chat/IntialParsedData";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public-only */}
        <Route element={<PublicRoute />}>
          <Route index path="/" element={<OnBoarding />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/guest" element={<GuestLogin />} />
          {/* <Route path="/company" element={<Company />} /> */}
        </Route>

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/plan" element={<PricingPlan />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/test" element={<IntialParsedData />} />
        </Route>
      </Routes>
    </Router>
  );
}
