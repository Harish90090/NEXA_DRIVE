import { motion } from 'framer-motion'
import { FaMicrochip, FaShieldAlt, FaWifi, FaGlobe } from 'react-icons/fa'

const Features = () => {
  const features = [
    {
      icon: <FaMicrochip className="w-12 h-12" />,
      title: "Autopilot",
      description: "Advanced safety and convenience features designed to assist with driving",
      details: ["360° Visibility", "Auto Lane Change", "Traffic-Aware Cruise Control"]
    },
    {
      icon: <FaShieldAlt className="w-12 h-12" />,
      title: "Safety First",
      description: "Highest safety ratings and advanced driver assistance systems",
      details: ["5-Star Rating", "Automatic Emergency Braking", "Collision Avoidance"]
    },
    {
      icon: <FaWifi className="w-12 h-12" />,
      title: "Connectivity",
      description: "Stay connected with over-the-air software updates and premium connectivity",
      details: ["Real-Time Traffic", "Streaming Media", "Live Camera"]
    },
    {
      icon: <FaGlobe className="w-12 h-12" />,
      title: "Global Network",
      description: "Access to the world's largest fast-charging network",
      details: ["30,000+ Superchargers", "Route Planning", "Automatic Payments"]
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-black to-nexa-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Advanced Technology</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Experience innovation at every level with our cutting-edge features and technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-nexa-accent/30 transition-all group"
            >
              <div className="text-nexa-accent mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 mb-6">{feature.description}</p>
              <ul className="space-y-2">
                {feature.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-400">
                    <div className="w-2 h-2 bg-nexa-accent rounded-full mr-3" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Interactive Demo Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-nexa-dark via-black to-nexa-dark rounded-2xl p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Experience Autopilot</h3>
              <p className="text-gray-400 mb-8">
                Our advanced Autopilot system enables your car to steer, accelerate and brake automatically 
                within its lane. Future updates will introduce full self-driving capability.
              </p>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Safety Score</span>
                    <span className="text-nexa-accent font-bold">98/100</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "98%" }}
                      transition={{ duration: 1 }}
                      className="h-full bg-nexa-accent"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Autonomy Level</span>
                    <span className="text-nexa-accent font-bold">Level 2+</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-nexa-accent"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-nexa-gray to-black rounded-xl overflow-hidden border border-white/10">
                {/* Mockup of Autopilot Interface */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-64 h-40 mx-auto mb-6 relative">
                      <div className="absolute inset-0 border-2 border-nexa-accent/30 rounded-lg" />
                      <div className="absolute top-4 left-4 w-2 h-2 bg-nexa-accent rounded-full animate-pulse" />
                      <div className="absolute top-4 right-4 w-2 h-2 bg-nexa-accent rounded-full animate-pulse" />
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-nexa-accent rounded-full" />
                    </div>
                    <div className="text-gray-400">Autopilot Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features