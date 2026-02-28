import { lazy, Suspense } from "react";
import DashboardLayout from "./components/layout/DashboardLayout";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Lazy load page
const Dashboard = lazy(() => import("./pages/Dashboard"));

const App = () => {
  return (
    <>
      <DashboardLayout>
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-screen">
              <p className="text-gray-500 text-lg">Loading...</p>
            </div>
          }
        >
          <Dashboard />
        </Suspense>
      </DashboardLayout>

      {/* Toast global */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
};

export default App;