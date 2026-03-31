import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/blogs")
      .then(res => {
        setBlogs(res.data);
      })
      .catch(err => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-white">
      <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-900">
        <div className="text-xl font-bold text-cyan-400">MyBlog</div>
        <div className="flex gap-6 text-sm">
          <Link to="/portfolio" className="hover:text-cyan-400">Trang chủ</Link>
          <Link to="/admin/editor" className="bg-cyan-500 text-black px-4 py-1 rounded font-bold">
            + Tạo bài mới
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-10 py-16">
        <h1 className="text-4xl font-bold mb-12">Những bài viết mới nhất</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link to={`/blog/${blog.id}`} key={blog.id} className="bg-[#12121a] rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500 transition-all">
              <img src={blog.image} className="w-full h-48 object-cover" alt={blog.title} />
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
                <p className="text-gray-400 text-sm line-clamp-3">{blog.desc}</p>
                <div className="mt-4 text-[10px] text-gray-500 uppercase">
                  {blog.date} • By {blog.author}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}