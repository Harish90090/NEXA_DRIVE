import { motion } from 'framer-motion'
import { useState } from 'react'

const Card = ({ 
  children,
  title,
  subtitle,
  image,
  imageAlt = '',
  hoverEffect = true,
  padding = true,
  border = true,
  shadow = true,
  className = '',
  onClick,
  overlayContent,
  tags = [],
  footer,
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false)
  
  const cardClasses = `
    relative overflow-hidden rounded-xl transition-all duration-300
    ${border ? 'border border-white/10' : ''}
    ${shadow ? 'shadow-lg' : ''}
    ${hoverEffect ? 'hover:shadow-2xl hover:border-white/20' : ''}
    ${padding ? 'p-6' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `.trim()
  
  const content = (
    <>
      {image && (
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img 
            src={image} 
            alt={imageAlt}
            className={`w-full h-48 object-cover transition-transform duration-700 ${
              hoverEffect && isHovered ? 'scale-110' : ''
            }`}
          />
          
          {overlayContent && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
              {overlayContent}
            </div>
          )}
          
          {tags.length > 0 && (
            <div className="absolute top-4 left-4 flex gap-2">
              {tags.map((tag, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-black/80 text-white text-xs rounded-full backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-xl font-bold mb-2">{title}</h3>
          )}
          {subtitle && (
            <p className="text-gray-400 text-sm">{subtitle}</p>
          )}
        </div>
      )}
      
      <div className="text-gray-300">
        {children}
      </div>
      
      {footer && (
        <div className="mt-6 pt-6 border-t border-white/10">
          {footer}
        </div>
      )}
      
      {/* Hover gradient overlay */}
      {hoverEffect && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-nexa-accent/5 via-transparent to-nexa-blue/5 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </>
  )
  
  if (onClick) {
    return (
      <motion.div
        whileHover={{ y: -5 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className={cardClasses}
        onClick={onClick}
        {...props}
      >
        {content}
      </motion.div>
    )
  }
  
  return (
    <div 
      className={cardClasses}
      onMouseEnter={() => hoverEffect && setIsHovered(true)}
      onMouseLeave={() => hoverEffect && setIsHovered(false)}
      {...props}
    >
      {content}
    </div>
  )
}

// Card subcomponents for better composition
Card.Header = ({ children, className = '' }) => (
  <div className={`mb-6 ${className}`}>{children}</div>
)

Card.Body = ({ children, className = '' }) => (
  <div className={`${className}`}>{children}</div>
)

Card.Footer = ({ children, className = '' }) => (
  <div className={`mt-6 pt-6 border-t border-white/10 ${className}`}>{children}</div>
)

Card.Stats = ({ items }) => (
  <div className="grid grid-cols-3 gap-4 mt-4">
    {items.map((item, index) => (
      <div key={index} className="text-center">
        <div className="text-2xl font-bold text-nexa-accent">{item.value}</div>
        <div className="text-xs text-gray-400 mt-1">{item.label}</div>
      </div>
    ))}
  </div>
)

export default Card