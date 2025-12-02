import { motion } from 'framer-motion'
import { HiArrowRight, HiLightningBolt, HiFlag, HiClock } from 'react-icons/hi'

const Models = () => {
  const vehicles = [
    {
      id: 1,
      name: "Nexa S",
      tagline: "Performance Redefined",
      specs: {
        range: "396 mi",
        topSpeed: "200 mph",
        acceleration: "1.99s 0-60 mph",
        power: "1,020 hp"
      },
      image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=1600",
      startingPrice: "$89,990"
    },
    {
      id: 2,
      name: "Nexa X",
      tagline: "Versatile Electric SUV",
      specs: {
        range: "348 mi",
        topSpeed: "155 mph",
        acceleration: "2.5s 0-60 mph",
        power: "1,020 hp"
      },
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600",
      startingPrice: "$99,990"
    },
    {
      id: 3,
      name: "Nexa 3",
      tagline: "Compact Efficiency",
      specs: {
        range: "272 mi",
        topSpeed: "140 mph",
        acceleration: "3.1s 0-60 mph",
        power: "450 hp"
      },
      image: "https://images.unsplash.com/photo-1511919884-0d6f5ac5e4e1?auto=format&fit=crop&w=1600",
      startingPrice: "$42,990"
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Electric Vehicles</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose from our lineup of high-performance electric vehicles designed for the future.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl bg-nexa-gray/30 backdrop-blur-sm"
            >
              {/* Vehicle Image */}
              <div className="h-64 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                  <p className="text-gray-400">{vehicle.tagline}</p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <HiLightningBolt className="w-6 h-6 mx-auto mb-2 text-nexa-accent" />
                    <div className="text-sm text-gray-400">Range</div>
                    <div className="text-lg font-bold">{vehicle.specs.range}</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <HiFlag className="w-6 h-6 mx-auto mb-2 text-nexa-accent" />
                    <div className="text-sm text-gray-400">Top Speed</div>
                    <div className="text-lg font-bold">{vehicle.specs.topSpeed}</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <HiClock className="w-6 h-6 mx-auto mb-2 text-nexa-accent" />
                    <div className="text-sm text-gray-400">0-60 mph</div>
                    <div className="text-lg font-bold">{vehicle.specs.acceleration}</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <HiLightningBolt className="w-6 h-6 mx-auto mb-2 text-nexa-accent" />
                    <div className="text-sm text-gray-400">Power</div>
                    <div className="text-lg font-bold">{vehicle.specs.power}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400">Starting at</div>
                    <div className="text-2xl font-bold">{vehicle.startingPrice}</div>
                  </div>
                  <button className="btn btn-primary flex items-center gap-2">
                    Order Now
                    <HiArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Performance Comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-nexa-dark to-nexa-gray p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Industry-Leading Performance</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-nexa-accent mb-2">1.99s</div>
              <div className="text-gray-400">Quickest 0-60 mph</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-nexa-accent mb-2">396 mi</div>
              <div className="text-gray-400">Longest Range</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-nexa-accent mb-2">200 mph</div>
              <div className="text-gray-400">Top Speed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-nexa-accent mb-2">1,020 hp</div>
              <div className="text-gray-400">Peak Power</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Models