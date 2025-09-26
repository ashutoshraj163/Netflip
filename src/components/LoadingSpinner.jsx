import React from 'react'
import { motion } from 'framer-motion'

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-netflix-dark z-50">
      <div className="text-center">
        <motion.div
          className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg text-white font-netflix"
        >
          {message}
        </motion.p>
      </div>
    </div>
  )
}

export default LoadingSpinner
