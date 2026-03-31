import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./pages/Home";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import Login from "./pages/Login";
import Editor from "./pages/Editor";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Outlet />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: "portfolio", element: <Home /> },
      { path: "blog", element: <BlogList /> },
      { path: "blog/:id", element: <BlogDetail /> },
      { path: "admin/editor", element: <Editor /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
