import { BrowserRouter as Router } from 'react-router-dom';
import AppRouter from "@/components/routers/Router";

export default function App() {
  return (
    <Router>
      {/* 토스트 메시지 */}
      <div id="toast-area" className="fixed bottom-4 inset-x-0 flex flex-col gap-2 justify-center z-9999 pointer-events-none"></div>
      <AppRouter/>
    </Router>
  );
}