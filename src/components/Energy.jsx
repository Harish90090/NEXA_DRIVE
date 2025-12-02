import { motion } from 'framer-motion'
import { HiSun, HiHome } from 'react-icons/hi'
import { FaBatteryFull } from 'react-icons/fa'

const Energy = () => {
  const products = [
    {
      icon: <HiSun className="w-16 h-16" />,
      title: "Solar Roof",
      description: "Generate clean energy with a roof that actually pays for itself",
      features: ["Durable Glass Tiles", "Weather Proof", "25-Year Warranty"],
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600",
      cta: "Order Now"
    },
    {
      icon: <FaBatteryFull className="w-16 h-16" />,
      title: "Powerwall",
      description: "Store your solar energy for use anytime—day or night",
      features: ["13.5 kWh Storage", "Seamless Backup", "App Control"],
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600",
      cta: "Learn More"
    }
  ]

  return (
    <section className="section-padding bg-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Sustainable Energy</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Power your home and reduce your dependence on the grid with clean energy solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="text-nexa-accent mb-4">
                    {product.icon}
                  </div>
                  <h3 className="text-3xl font-bold mb-2">{product.title}</h3>
                  <p className="text-gray-300">{product.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {product.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-lg p-4 text-center"
                  >
                    <div className="text-sm text-gray-400">{feature}</div>
                  </div>
                ))}
              </div>

              <button className="btn btn-primary w-full py-4 text-lg">
                {product.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-nexa-accent/20 via-transparent to-nexa-blue/20 rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">40%</div>
              <div className="text-gray-400">Energy Bill Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-gray-400">Energy Security</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">$0</div>
              <div className="text-gray-400">Upfront Cost Options</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Energy