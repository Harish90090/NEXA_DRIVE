import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiLocationMarker, HiLightningBolt, HiGlobe } from 'react-icons/hi'

const Charging = () => {
  const [chargingSpeed, setChargingSpeed] = useState(250)

  const chargingStations = [
    { location: "India , Delhi", chargers: 48, available: 32 },
    { location: "India ,Bangalore", chargers: 36, available: 18 },
    { location: "India ,Mumbai", chargers: 24, available: 12 },
    { location: "India ,Chennai", chargers: 32, available: 24 },
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-nexa-dark to-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Charging Network</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Access the world's largest and fastest charging network.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Charging Speed Demo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-nexa-gray to-black rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <HiLightningBolt className="w-8 h-8 text-nexa-accent" />
              <h3 className="text-2xl font-bold">Supercharging Speed</h3>
            </div>

            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-gray-400">Current Speed</span>
                <span className="text-2xl font-bold text-nexa-accent">{chargingSpeed} kW</span>
              </div>
              <input
                type="range"
                min="50"
                max="350"
                step="50"
                value={chargingSpeed}
                onChange={(e) => setChargingSpeed(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-nexa-accent"
              />
              <div className="flex justify-between text-sm text-gray-400 mt-2">
                <span>50 kW</span>
                <span>150 kW</span>
                <span>250 kW</span>
                <span>350 kW</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                <span className="text-gray-400">Charge Time (10-80%)</span>
                <span className="font-bold">{Math.round(75/chargingSpeed*60)} minutes</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                <span className="text-gray-400">Range per 15 minutes</span>
                <span className="font-bold">{Math.round(chargingSpeed/4*3)} miles</span>
              </div>
            </div>
          </motion.div>

          {/* Charging Stations Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-black to-nexa-gray rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <HiGlobe className="w-8 h-8 text-nexa-accent" />
              <h3 className="text-2xl font-bold">Global Network</h3>
            </div>

            <div className="mb-8">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">30,000+</div>
                <div className="text-gray-400">Superchargers</div>
              </div>

              <div className="space-y-4">
                {chargingStations.map((station, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <HiLocationMarker className="w-5 h-5 text-nexa-accent" />
                      <div>
                        <div className="font-medium">{station.location}</div>
                        <div className="text-sm text-gray-400">{station.chargers} chargers total</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-nexa-accent">{station.available} available</div>
                      <div className="text-sm text-gray-400">Now</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-primary w-full py-4">
              View All Stations
            </button>
          </motion.div>
        </div>

        {/* Charging Comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-black to-nexa-dark rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Charging Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 text-gray-400 font-normal">Charger Type</th>
                  <th className="text-left py-4 text-gray-400 font-normal">Speed</th>
                  <th className="text-left py-4 text-gray-400 font-normal">Miles per hour</th>
                  <th className="text-left py-4 text-gray-400 font-normal">Cost per session</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="py-4 font-medium">Supercharger V3</td>
                  <td className="py-4">
                    <span className="text-nexa-accent font-bold">250 kW</span>
                  </td>
                  <td className="py-4">Up to 1,000</td>
                  <td className="py-4">Rs 2500</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-4 font-medium">Destination Charging</td>
                  <td className="py-4">11.5 kW</td>
                  <td className="py-4">Up to 44</td>
                  <td className="py-4">Free</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium">Home Charging</td>
                  <td className="py-4">7.6 kW</td>
                  <td className="py-4">Up to 30</td>
                  <td className="py-4">Rs.50/kWh</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Charging