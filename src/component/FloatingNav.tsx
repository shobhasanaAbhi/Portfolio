"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { ScrollVelocityRow } from "../components/magicui/scroll-based-velocity";


export default function Navbar() {
    const [isVisible, setIsVisible] = useState(false)

    return (
        <div className="relative h-full w-screen overflow-hidden z-10">
            <div className="fixed bottom-10 w-full flex flex-col items-center pointer-events-none">
                <AnimatePresence>
                    {isVisible && (
                        <motion.div
                            initial={{ opacity: 0, y: 80 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 80 }}
                            className="flex flex-col-reverse items-center pointer-events-auto"
                        >
                            <a href="mailto:abhi.shobhasana@gmail.com" target="_blank" className="flex bg-[#0000007b] backdrop-blur-lg text-white w-[35rem] h-15 items-center justify-center border border-[#ebebeb30] rounded-br-2xl rounded-bl-2xl"                           >
                                Email
                            </a>
                            <a href="https://www.linkedin.com/in/abhi-shobhasana/" target="_blank" className="flex bg-[#0000007b] backdrop-blur-lg text-white w-[35rem] h-15 items-center justify-center border border-[#ebebeb30]">
                                LinkedIN
                            </a>
                            <a href="https://github.com/Codeby-Abhi" target="_blank" className="flex bg-[#0000007b] backdrop-blur-lg text-white w-[35rem] h-15 items-center justify-center border border-[#ebebeb30] rounded-tr-2xl rounded-tl-2xl">
                                Github
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 1, animationDuration: '10s', animationDelay: '5s', animationTimingFunction: 'ease-in-out' }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}

                    className="Navigation flex w-3/4 bg-[#0000007b] h-20 lg:w-1/2 md:w-3/4 sm:w-3/4 items-center justify-between px-4  backdrop-blur-lg rounded-2xl border-2 border-[#ebebeb30] pointer-events-auto">
                    <div className="text-white font-medium h-10 w-10 sm:h-12 sm:w-12 rounded-full">
                        <img src="https://avatars.githubusercontent.com/u/47987294?v=4" alt="img" className="h-full w-full rounded-full" />
                    </div>
                    <div className="text-white font-medium flex items-left flex-col text-2xl w-full ml-5 mr-10 overflow-hidden">
                        <div>
                            ABHI PATEL
                        </div>
                        <div className="flex flex-row text-xs font-thin text-gray-100 mt-2 whitespace-nowrap uppercase">
                            <ScrollVelocityRow baseVelocity={2} direction={1}>
                                FRAMER MOTION • SPLINE • GSAP • LOCOMOTIVE • NEXTJS • REACTJS • THREEJS • TAILWINDCSS • JAVASCRIPT • TYPESCRIPT • HTML • CSS •
                            </ScrollVelocityRow>
                        </div>
                    </div>
                    <motion.button
                        className="flex items-center justify-center w-8 h-8 text-white"
                        onClick={() => setIsVisible(!isVisible)}
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ color: '#808080' }}
                    >
                        {isVisible ? <IoMdClose className="h-5 w-5" /> : <RxHamburgerMenu className="h-5 w-5" />}
                    </motion.button>
                </motion.div >
            </div>
        </div >
    )
}