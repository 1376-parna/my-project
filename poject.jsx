import React from "react";

export default function NewAgriRoadWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-white">NAR</div>
            <div>
              <h1 className="text-lg font-semibold">New Agri Road</h1>
              <p className="text-xs text-gray-500">Grain Trading & Logistics Company</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-yellow-600">About</a>
            <a href="#products" className="hover:text-yellow-600">Products</a>
            <a href="#projects" className="hover:text-yellow-600">Projects</a>
            <a href="#contracts" className="hover:text-yellow-600">Contracts</a>
            <a href="#contact" className="hover:text-yellow-600">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm">Get in Touch</a>
            <button className="md:hidden p-2 rounded-md bg-gray-100">Menu</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="bg-white rounded-2xl shadow p-8 mb-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3">Supplying & Trading Grains from Russia & Kazakhstan to Global Markets</h2>
            <p className="text-gray-600 leading-relaxed mb-6">New Agri Road is a leading supplier and logistics operator for grains and edible oils — focused on quality, sustainability and on-time delivery.</p>
            <div className="flex gap-3">
              <a href="#contact" className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-lg">Request a Quote</a>
              <a href="#about" className="inline-block border border-gray-200 px-5 py-3 rounded-lg">About Us</a>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-gray-600">
              <div className="bg-gray-50 p-3 rounded-lg">Origin: Russia & Kazakhstan</div>
              <div className="bg-gray-50 p-3 rounded-lg">Active Markets: Turkey, Oman, Iran, Iraq</div>
              <div className="bg-gray-50 p-3 rounded-lg">Expertise: Barley, Corn, Soybean, Meals</div>
            </div>
          </div>

          <div className="w-full md:w-1/3">
            <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-4 shadow-sm">
              <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5a9b2e4c2f0d9ea1d8b2f4a1b5b6d4b9" alt="grain" className="rounded-lg w-full h-48 object-cover" />
              <div className="mt-4">
                <h3 className="font-semibold">Quality Assurance</h3>
                <p className="text-sm text-gray-600">Strict quality control, compliance with international standards and proper packaging for safe transport.</p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-2xl font-semibold mb-4">About New Agri Road</h3>
            <p className="text-gray-700 leading-relaxed">New Agri Road is an active grain trading and logistics company connecting export markets from Russia and Kazakhstan to the Middle East and Asia. Our mission is to deliver high-quality products from farm to industry through sustainable and transparent methods.</p>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Vision</h4>
                <p className="text-sm text-gray-600 mt-2">Becoming a global leader in grain trading and a benchmark for sustainability and transparency.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Mission</h4>
                <p className="text-sm text-gray-600 mt-2">Supplying high-quality products, expanding supply networks and innovating in logistics.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Values</h4>
                <p className="text-sm text-gray-600 mt-2">Sustainability, quality, trust and long-term collaboration with stakeholders.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-2xl font-semibold mb-4">Our Products</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {title: 'Barley', desc: 'Selected for feed and malting industries'},
                {title: 'Corn', desc: 'Non-GMO corn for food and industrial uses'},
                {title: 'Soybean', desc: 'Ideal for oil extraction and food processing'},
                {title: 'Soybean Meal', desc: 'Protein-rich for livestock and poultry'},
                {title: 'Sunflower Meal', desc: 'Nutrient-rich feed for animals'},
                {title: 'Crude Vegetable Oil', desc: 'For industrial and food processing uses'},
              ].map((p) => (
                <div key={p.title} className="p-4 border border-gray-100 rounded-lg">
                  <h4 className="font-semibold mb-2">{p.title}</h4>
                  <p className="text-sm text-gray-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-2xl font-semibold mb-4">Projects & Initiatives</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="p-4 bg-gray-50 rounded-lg">⬢ Upgrading storage & processing facilities for quality improvement</li>
              <li className="p-4 bg-gray-50 rounded-lg">⬢ Optimizing logistics and transport networks</li>
              <li className="p-4 bg-gray-50 rounded-lg">⬢ Sustainable agriculture programs with local farmers</li>
              <li className="p-4 bg-gray-50 rounded-lg">⬢ Expanding international markets in the Middle East & Asia</li>
            </ul>
          </div>
        </section>

        {/* Contracts */}
        <section id="contracts" className="mb-8">
          <div className="bg-white rounded-2xl shadow p-6 overflow-auto">
            <h3 className="text-2xl font-semibold mb-4">Sample Contracts (2025)</h3>
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Contract No</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Seller</th>
                  <th className="p-3 text-left">Buyer</th>
                  <th className="p-3 text-left">Commodity</th>
                  <th className="p-3 text-left">Quantity (Tons)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['25-04-MUS-R','18-Jan-25','Marine Universal Services Ltd','REKONA General Trading LLC','Feed barley (Kazakh origin)','15,000'],
                  ['25-13-MUS-R','13-Mar-25','Marine Universal Services Ltd','REKONA General Trading LLC','Sunflower oil (Kazakhstan)','1,500'],
                  ['R-050625','6-May-25','Trading House Europe And Middle East Ltd','REKONA General Trading LLC','Feed corn (Russia)','37,500'],
                ].map((r) => (
                  <tr key={r[0]} className="border-b">
                    {r.map((c, i) => (
                      <td key={i} className="p-3">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-8">
          <div className="bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-semibold mb-3">Contact Us</h3>
              <p className="text-gray-700">We welcome business proposals and partnerships. Feel free to reach out.</p>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div>📞 Phone: +98 21 2685 5526</div>
                <div>📱 Mobile: +98 912 177 7505</div>
                <div>📍 Address: Unit 4, Sa’ad Abad Building, Taheri Street, Zafaraniyeh, Vali Asr Street, Tehran, Iran</div>
                <div className="mt-4">
                  <a href="mailto:info@newagriroad.example" className="inline-block bg-gray-100 px-4 py-2 rounded-lg">Email: info@newagriroad.example</a>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Quick Contact Form</h4>
              <form className="space-y-3">
                <input className="w-full p-3 border rounded-lg" placeholder="Full Name" />
                <input className="w-full p-3 border rounded-lg" placeholder="Email or Phone" />
                <textarea className="w-full p-3 border rounded-lg" rows={4} placeholder="Your Message"></textarea>
                <div className="flex justify-end">
                  <button type="button" className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg">Send</button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <footer className="text-center text-xs text-gray-500 py-6">© 2025 New Agri Road — All rights reserved.</footer>
      </main>
    </div>
  );
}
