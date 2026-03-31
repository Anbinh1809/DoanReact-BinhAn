import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <nav className="flex justify-between items-center px-10 py-6 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="text-2xl font-bold text-blue-600">
          My<span className="text-slate-800">Portfolio</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-blue-600">
            Trang chủ
          </a>
          <a href="#about" className="hover:text-blue-600">
            Giới thiệu
          </a>
          <a href="#skills" className="hover:text-blue-600">
            Kỹ năng
          </a>
          <a href="#goals" className="hover:text-blue-600">
            Mục tiêu
          </a>
          <a href="#contact" className="hover:text-blue-600">
            Liên hệ
          </a>
        </div>
      </nav>

      <section
        id="home"
        className="flex flex-col items-center text-center py-20 px-4"
      >
        <div className="relative mb-8">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-[0_0_50px_rgba(59,130,246,0.5)]">
            <img
              src="./img/anh.jpg"
              alt="Avatar Lê Bình An"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-4">
          Xin chào, tôi là <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">
            Lê Bình An
          </span>
        </h1>
        <p className="text-slate-500 text-lg mb-10">
          Sinh viên IT tại FPT Polytechnic & Aptech
        </p>

        <Link
          to="/blog"
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          Khám phá MyBlog <span>→</span>
        </Link>
      </section>

      <section id="about" className="max-w-6xl mx-auto py-20 px-6">
        <div className="mb-12">
          <h2 className="text-4xl font-bold inline-block border-b-4 border-blue-600 pb-2">
            VỀ <span className="text-blue-600">TÔI</span>
          </h2>
          <p className="mt-6 text-slate-500 leading-relaxed max-w-2xl">
            Tôi là một sinh viên IT đam mê ReactJS, Tailwind CSS và phát triển
            web hiện đại. Tôi thích viết code sạch và giải quyết các vấn đề
            logic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard icon="👤" label="Họ và tên" value="Lê Bình An" />
          <InfoCard icon="📅" label="Ngày sinh" value="18/09/2008" />
          <InfoCard
            icon="🎓"
            label="Học vấn"
            value="FPT Polytechnic & Aptech"
          />
          <InfoCard icon="✉️" label="Email" value="anbinhle1809@gmail.com" />
          <InfoCard icon="📞" label="Số điện thoại" value="0775321360" />
        </div>
      </section>

      <section id="skills" className="bg-slate-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 uppercase">
            Kỹ năng <span className="text-blue-600">của tôi</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            <SkillCard name="ReactJS" level="Nâng cao" color="text-blue-500" />
            <SkillCard name="Java" level="Khá" color="text-orange-600" />
            <SkillCard name="HTML" level="Nâng cao" color="text-red-500" />
            <SkillCard name="CSS" level="Nâng cao" color="text-blue-400" />
            <SkillCard name="Github" level="Khá" color="text-slate-800" />
          </div>
        </div>
      </section>

      <section id="goals" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold mb-4 text-center uppercase">
          Mục tiêu <span className="text-blue-600">của tôi</span>
        </h2>
        <p className="text-slate-500 text-center mb-16 max-w-2xl mx-auto">
          Những dự định và định hướng phát triển bản thân của tôi sau khi hoàn
          thành chương trình học tại Aptech.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GoalCard
            title="Trở Thành Lập Trình Viên Chuyên Nghiệp"
            desc="Nắm vững kiến thức nền tảng và nâng cao về Front-end và Back-end để trở thành Full-stack Developer."
          />
          <GoalCard
            title="Làm Chủ Công Nghệ Mới"
            desc="Thành thạo ReactJS, CSS và các công cụ phát triển phần mềm hiện đại nhất."
          />
        </div>
      </section>

      <footer className="border-t border-slate-100 py-12 text-center">
        <div className="text-2xl font-bold text-blue-600 mb-6">
          My<span className="text-slate-800">Portfolio</span>
        </div>
        <div className="flex justify-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer">
            in
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer">
            f
          </div>
        </div>
        <p className="text-slate-400 text-xs">
          © 2024. Thiết kế và lập trình bởi Lê Bình An.
        </p>
      </footer>
    </div>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="bg-slate-50 p-6 rounded-2xl flex items-center gap-4 border border-slate-100">
      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl">
        {icon}
      </div>
      <div>
        <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">
          {label}
        </p>
        <p className="font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function SkillCard({ name, level, color }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 w-40 flex flex-col items-center hover:-translate-y-2 transition-transform">
      <div className={`text-4xl mb-4 ${color}`}>◈</div>
      <p className="font-bold text-slate-800 mb-1">{name}</p>
      <span className="text-[10px] uppercase font-bold bg-slate-100 px-2 py-1 rounded text-slate-500">
        {level}
      </span>
    </div>
  );
}

function GoalCard({ title, desc }) {
  return (
    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex gap-6 items-start">
      <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">🎯</div>
      <div>
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
