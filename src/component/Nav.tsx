import { motion } from "motion/react"

const Nav = () => {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0}}
        animate={{ opacity: 1}}
        transition={{ duration: 1 }}
       className="absolute top-0 left-0 p-5 text-gray-400 flex flex-col gap-2">
        <div className="text-xs">
          IND BASED
        </div>
        <div className="text-xs">
          [OPEN TO WORK GLOBALLY]
        </div>
      </motion.div>
    </>
  )
}

export default Nav