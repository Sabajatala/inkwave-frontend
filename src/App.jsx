import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Post from './pages/Post'
import AuthPage from './pages/AuthPage'
import UserProfile from './pages/UserProfile'
import AdminDashboard from './pages/AdminDashboard'
import Category from './pages/Category'
import AllCategories from './pages/AllCategories'
import Tag from './pages/Tag'
import Search from './pages/Search'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:slug" element={<Post />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/user/:username" element={<UserProfile />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/category/:category" element={<Category />} />
        <Route path="/category" element={<AllCategories />} />
        <Route path="/category/:category" element={<Category />} />
        <Route path="/tag/:tag" element={<Tag />} />
        <Route path="/search" element={<Search />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}