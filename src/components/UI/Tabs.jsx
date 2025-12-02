import { useState } from 'react'
import { motion } from 'framer-motion'

const Tabs = ({ 
  tabs, 
  defaultActive = 0,
  onChange,
  className = ''
}) => {
  const [activeTab, setActiveTab] = useState(defaultActive)
  
  const handleTabClick = (index) => {
    setActiveTab(index)
    onChange?.(index)
  }
  
  return (
    <div className={className}>
      <div className="flex border-b border-white/10">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(index)}
            className={`relative px-6 py-3 font-medium text-sm transition-colors ${
              activeTab === index 
                ? 'text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
            
            {activeTab === index && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-nexa-accent"
              />
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-6">
        {tabs[activeTab]?.content}
      </div>
    </div>
  )
}

export default Tabs