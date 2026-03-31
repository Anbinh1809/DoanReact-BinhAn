import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Editor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    content: "",
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    author: "Lê Bình An"
  });

  const wordCount = formData.content.trim() === "" ? 0 : formData.content.trim().split(/\s+/).length;
  const charCount = formData.content.length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const postData = { 
        ...formData, 
        desc: formData.content.substring(0, 150) + "..." 
      };
      await axios.post("http://localhost:3000/blogs", postData);
      navigate("/blog");
    } catch (error) {
      alert("Lỗi đăng bài!");
    }
  };

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-white p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-12">Tạo bài đăng mới</h1>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div>
            <label className="flex items-center gap-2 text-gray-400 text-sm mb-3 font-medium">
              <span>📄</span> Tiêu đề bài viết
            </label>
            <input 
              type="text" 
              className="w-full bg-[#12121a] border border-gray-800 rounded-xl p-4 outline-none focus:border-cyan-500 transition-all"
              placeholder="Enter your article title..."
              required 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-gray-400 text-sm mb-3 font-medium">
              <span>🖼️</span> Dán link ảnh
            </label>
            <input 
              type="text" 
              className="w-full bg-[#12121a] border border-gray-800 rounded-xl p-4 outline-none focus:border-cyan-500 transition-all mb-4"
              placeholder="https://example.com/image.jpg"
              required 
              onChange={(e) => setFormData({...formData, image: e.target.value})} 
            />
            
            <div className="w-full h-80 bg-[#12121a] border border-dashed border-gray-800 rounded-2xl flex items-center justify-center overflow-hidden">
              {formData.image ? (
                <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center text-gray-600">
                  <div className="text-4xl mb-2">🖼️</div>
                  <p className="text-sm">Xem trước hình ảnh bìa sẽ xuất hiện ở đây</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-gray-400 text-sm mb-3 font-medium">
              <span>📝</span> Nội dung
            </label>
            <textarea 
              rows="12" 
              className="w-full bg-[#12121a] border border-gray-800 rounded-xl p-6 outline-none focus:border-cyan-500 transition-all"
              placeholder="Viết nội dung bài viết của bạn ở đây..."
              required 
              onChange={(e) => setFormData({...formData, content: e.target.value})}
            ></textarea>
            <div className="mt-3 text-xs text-gray-600">
              {charCount} ký tự - {wordCount} từ
            </div>
          </div>

          <div className="flex gap-4 pt-8 border-t border-gray-900">
            <button 
              type="submit" 
              className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all"
            >
              Đăng bài viết
            </button>
            <button 
              type="button"
              onClick={() => navigate("/blog")}
              className="px-10 bg-[#12121a] text-gray-400 font-bold py-4 rounded-xl border border-gray-800 hover:bg-gray-800 transition-all"
            >
              Loại bỏ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}