import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";

//bagian untuk memanggil layout dashboard 
const App = () => {
  return (
    <DashboardLayout>
      <Dashboard />
    </DashboardLayout>
  );
};

export default App;
