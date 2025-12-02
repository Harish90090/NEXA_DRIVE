import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-nexa-accent'
  
  const variants = {
    primary: 'bg-nexa-accent text-white hover:bg-red-700',
    secondary: 'bg-white text-nexa-dark hover:bg-gray-200',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-nexa-dark',
    ghost: 'text-gray-300 hover:text-white hover:bg-white/10',
    dark: 'bg-black text-white border border-white/20 hover:bg-white hover:text-black'
  }
  
  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
    xlarge: 'px-10 py-5 text-xl'
  }
  
  const widthClass = fullWidth ? 'w-full' : ''
  
  const buttonClasses = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${widthClass}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim()
  
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      whileHover={disabled ? {} : { scale: 1.05 }}
      className={buttonClasses}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className="mr-2" size={size === 'small' ? 16 : size === 'large' ? 20 : 18} />
      )}
      
      <span>{children}</span>
      
      {Icon && iconPosition === 'right' && (
        <Icon className="ml-2" size={size === 'small' ? 16 : size === 'large' ? 20 : 18} />
      )}
    </motion.button>
  )
}

export default Button