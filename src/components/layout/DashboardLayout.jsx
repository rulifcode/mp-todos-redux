import Header from "./Header";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="py-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;
