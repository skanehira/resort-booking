import { Routes, Route } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import {
  SearchPage,
  RoomListPage,
  PlanDetailPage,
  BookingFormPage,
  BookingCompletePage,
} from "./pages";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header transparent />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/rooms" element={<RoomListPage />} />
          <Route path="/rooms/:roomId/plans/:planId" element={<PlanDetailPage />} />
          <Route path="/booking" element={<BookingFormPage />} />
          <Route path="/booking/complete" element={<BookingCompletePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
