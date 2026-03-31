import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/portfolio");
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-[#1a1a24] p-10 rounded-3xl w-full max-w-md border border-gray-800 shadow-2xl">
        <h2 className="text-white text-3xl font-semibold mb-1">
          Chào mừng trở lại  
        </h2>
        <p className="text-blue-400 text-sm mb-8">Lê Bình An</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-400 text-xs mb-2 uppercase tracking-widest">
              Email
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full bg-[#12121a] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-400 text-xs mb-2 uppercase tracking-widest">
              Mật khẩu
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-[#12121a] border border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-500 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all mt-4"
          >
            Đăng nhập
          </button>

          <div className="text-center mt-6">
            <a href="#" className="text-gray-500 text-sm hover:text-gray-300">
              Quên mật khẩu?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
