import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/blogs/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!blog) return <div className="p-20 text-center text-gray-500">Đang tải bài viết...</div>;

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-white font-sans pb-20">
      <nav className="flex justify-between items-center px-10 py-4 border-b border-gray-900 sticky top-0 bg-[#0a0a0f]/90 backdrop-blur-sm z-50">
        <div className="text-xl font-bold">Bài viết</div>
        <div className="flex gap-8 text-sm items-center">
          <Link to="/portfolio" className="text-gray-400 hover:text-white">Trang chủ</Link>
          <Link to="/blog" className="text-gray-400 hover:text-white">Blog</Link>
          <Link 
            to="/admin/editor" 
            className="bg-cyan-500 text-black px-4 py-2 rounded-lg font-bold hover:scale-105 transition-all"
          >
            + Viết bài mới
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 mt-12">
        <Link to="/blog" className="text-cyan-400 text-sm flex items-center gap-2 mb-8 hover:underline">
          ← Quay lại trang bài viết
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          {blog.title}
        </h1>

        <div className="text-gray-500 text-sm mb-10 flex gap-4">
          <span>{blog.date}</span>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <div className="rounded-3xl overflow-hidden mb-12 shadow-2xl border border-gray-800">
          <img src={blog.image} alt={blog.title} className="w-full h-auto object-cover" />
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line mb-8">
            {blog.content || blog.desc}
          </p>
          
          <h2 className="text-2xl font-bold mt-12 mb-6 border-l-4 border-cyan-500 pl-4 text-white">
            Nội dung bổ sung
          </h2>
          
          <p className="text-gray-400 leading-relaxed mb-8">
            {blog.content}
          </p>
        </div>
      </div>
    </div>
  );
}