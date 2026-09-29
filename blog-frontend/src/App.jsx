import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import BlogList from "./pages/BlogList";
import MyBlogs from "./pages/MyBlogs";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";    
import AdminPanel from "./pages/AdminPannel"; 
import Blogs from "./pages/BlogList"; 
import AdminBlogs from "./pages/AdminBlogs";
import AdminUsers from "./pages/AdminUsers";


function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Panel Route */}
        <Route path="/admin" element={<AdminPanel />} />  
        <Route path="/admin/blogs" element={<AdminBlogs />} />
        <Route path="/admin/users" element={<AdminUsers />} />

        

        {/* Admin Dashboard Route */}
        <Route path="/dashboard" element={<Dashboard />} />  

        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/blogs"
          element={
            <PrivateRoute>
              <BlogList />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-blogs"
          element={
            <PrivateRoute>
              <MyBlogs />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-blog"
          element={
            <PrivateRoute>
              <AddBlog />
            </PrivateRoute>
          }
        />

        <Route
          path="/edit-blog"
          element={
            <PrivateRoute>
              <EditBlog />
            </PrivateRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
