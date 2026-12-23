import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import History from './pages/History';
import Directory from './pages/Directory';
import Register from './pages/Register';
import Batches from './pages/Batches';
import BatchDetail from './pages/BatchDetail';
import BloodDonors from './pages/BloodDonors';
import Memories from './pages/Memories';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Profile from './pages/Profile';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAlumni from './pages/admin/AdminAlumni';
import AdminMedia from './pages/admin/AdminMedia';
import AdminBlog from './pages/admin/AdminBlog';
import AdminSettings from './pages/admin/AdminSettings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Creator from './pages/Creator';

export default function App() {
  return (
    <BrowserRouter basename="/aramkathi-alumni-hub">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/history" element={<History />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/register" element={<Register />} />
          <Route path="/batches" element={<Batches />} />
          <Route path="/batches/:year" element={<BatchDetail />} />
          <Route path="/blood-donors" element={<BloodDonors />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/alumni/:slug" element={<Profile />} />
          <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="alumni" element={<AdminAlumni />} />
          <Route path="media" element={<AdminMedia />} />
          <Route path="blog" element={<AdminBlog />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/this-site-made-by" element={<Creator />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
