 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@robots.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-indigo-700 to-purple-700 text-white"
      >
        <h1 className="text-5xl font-bold mb-4">Welcome to Future Robots</h1>
        <p className="text-lg max-w-2xl mb-6">
          Smart, innovative, and futuristic robots built to make life easier and better.
        </p>
        <a
          href="#features"
          className="bg-white text-indigo-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore Features
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Robot Features</h2>
          <p className="text-gray-600 mb-12">
            Our robots are designed with cutting-edge technology to meet all your needs.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🤖 AI Powered</h3>
              <p>Robots that learn, adapt, and make smart decisions.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🔋 Long Battery</h3>
              <p>High-efficiency power systems for longer performance.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🛠️ Multi-Functional</h3>
              <p>Robots built for home, industry, and personal assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            We are pioneers in robotics, dedicated to creating intelligent machines that
            revolutionize industries and homes worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Innovation</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              ⚙️ <h3 className="font-semibold mt-2">Advanced Tech</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Impact</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Robots</h2>
          <p className="text-gray-600 mb-12">Explore our latest robot models for every need.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏠 Home Assistant</h3>
              <p>Smart robot to help you with daily tasks at home.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏭 Industrial Bot</h3>
              <p>Strong and precise robots for heavy industries.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">👩‍⚕️ Medical Assistant</h3>
              <p>Robots designed to assist in healthcare and hospitals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">Have questions about our robots? Get in touch!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@robots.com" className="text-indigo-600">info@robots.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-indigo-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-indigo-600 text-white py-3 px-6 rounded-full hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Future Robots. All rights reserved.</p>
        <p>📧 info@robots.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
