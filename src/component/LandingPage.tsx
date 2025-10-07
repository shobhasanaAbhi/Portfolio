import Spline from '@splinetool/react-spline';
import { motion } from "motion/react"

const Globe = () => {
    return (
        <div
            className="relative flex items-center justify-center min-h-screen w-full overflow-hidden">
            <div className='text-3xl font-bold absolute h-20 w-30 bottom-7 right-8 bg-[#171717] md:text-4xl z-1'>
            </div>
            <motion.div initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='absolute flex flex-col gap-2 px-4 text-center z-10'>
                <div

                    className='flex justify-center-safe w-full text-gray-200 text-sm sm:text-base md:text-lg'>
                    A CREATIVE
                </div>
                <div className='text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white whitespace-nowrap'>
                    WEB DEVELOPER
                </div>
                <div className='text-xs sm:text-sm md:text-base flex justify-center text-gray-300 cursor-default px-2 py-1'>
                    [ who brings designs to life with pixel-perfect precision and seamless functionality ✨ ] 
                </div>
            </motion.div>
            <div className="w-full h-full absolute">
                <Spline scene="https://prod.spline.design/Gnr9BXGdXkZtWxox/scene.splinecode" />
            </div>
        </div>
    )
}

export default Globe