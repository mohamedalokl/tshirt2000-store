import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import OrderTracking from './pages/OrderTracking';
import Wishlist from './pages/Wishlist';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import AdminDashboard from './pages/admin/Dashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ManageShipping from './pages/admin/ManageShipping';
import ManagePayment from './pages/admin/ManagePayment';
import ManageUsers from './pages/admin/ManageUsers';
import AdminLayout from './components/layout/AdminLayout';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user && isAdmin ? children : <Navigate to="/" />;
};

const LoadingScreen = () => (
  <div className="min-h-screen bg-white dark:bg-dark-500 flex items-center justify-center transition-colors duration-300">
    <div className="text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 flex items-center justify-center mx-auto mb-4 animate-pulse">
        <span className="text-2xl font-black text-primary">T</span>
      </div>
      <div className="w-32 h-1 bg-gray-200 dark:bg-white/10 rounded-full mx-auto overflow-hidden">
        <div className="h-full bg-primary rounded-full animate-shimmer" style={{width:'60%'}}></div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-500 text-gray-900 dark:text-white transition-colors duration-300">
      <Routes>
        <Route path="/admin/*" element={
          <AdminRoute>
            <AdminLayout>
              <Routes>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<ManageProducts />} />
                <Route path="orders" element={<ManageOrders />} />
                <Route path="shipping" element={<ManageShipping />} />
                <Route path="payment" element={<ManagePayment />} />
                <Route path="users" element={<ManageUsers />} />
              </Routes>
            </AdminLayout>
          </AdminRoute>
        } />
        <Route path="*" element={
          <>
            <Navbar />
            <main className="pt-16 md:pt-20 pb-16 md:pb-0">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/orders" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
                <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs />} />
              </Routes>
            </main>
            <Footer />
            <BottomNav />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;
