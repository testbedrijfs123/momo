import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '@/lib/i18n';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Inventory from '@/pages/Inventory';
import CarDetail from '@/pages/CarDetail';
import Financing from '@/pages/Financing';
import BookTestDrive from '@/pages/BookTestDrive';
import Contact from '@/pages/Contact';
import Warranty from '@/pages/Warranty';
import Service from '@/pages/Service';
import Accessories from '@/pages/Accessories';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import PageNotFound from '@/lib/PageNotFound';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/car/:id" element={<CarDetail />} />
            <Route path="/financing" element={<Financing />} />
            <Route path="/book" element={<BookTestDrive />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/warranty" element={<Warranty />} />
            <Route path="/service" element={<Service />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App