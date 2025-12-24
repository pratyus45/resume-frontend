import React from 'react'

const Footer = () => {
  return (
    <>
      <footer className="w-full overflow-hidden py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-[13px] text-gray-500 bg-linear-to-r from-white via-green-200/60 to-white mt-40">

        {/* MAIN ROW */}
        <div className="flex flex-wrap justify-center lg:justify-between gap-10 md:gap-16">

          {/* LEFT SIDE COLUMNS */}
          <div className="flex flex-wrap items-start gap-10 md:gap-[60px] xl:gap-[140px]">

            {/* Logo */}
            <a href="/">
              <img src="/logo.svg" alt="logo" className='h-11 w-auto' />
            </a>

            {/* Product */}
            <div>
              <p className="text-slate-800 font-semibold">Product</p>
              <ul className="mt-2 space-y-2">
                <li><a href="/" className="hover:text-green-600 transition">Home</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Support</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Pricing</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Affiliate</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <p className="text-slate-800 font-semibold">Resources</p>
              <ul className="mt-2 space-y-2">
                <li><a href="/" className="hover:text-green-600 transition">Company</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Blogs</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Community</a></li>
                <li>
                  <a href="/" className="hover:text-green-600 transition">
                    Careers
                    <span className="text-xs text-white bg-green-600 rounded-md ml-2 px-2 py-1">
                      We’re hiring!
                    </span>
                  </a>
                </li>
                <li><a href="/" className="hover:text-green-600 transition">About</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="text-slate-800 font-semibold">Legal</p>
              <ul className="mt-2 space-y-2">
                <li><a href="/" className="hover:text-green-600 transition">Privacy</a></li>
                <li><a href="/" className="hover:text-green-600 transition">Terms</a></li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE – SOCIAL ICONS */}
          <div className="flex flex-col items-start gap-3">
            <p className="max-w-60">Making every customer feel valued.</p>

            <div className="flex items-center gap-4">
              {/* Social icons remain SAME */}
            </div>
          </div>

        </div>

        {/* CENTERED COPYRIGHT */}
        <p className="mt-10 text-center text-slate-700 font-semibold">
          © 2025 ResumeBuilder
        </p>

      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>
    </>
  )
}

export default Footer;
