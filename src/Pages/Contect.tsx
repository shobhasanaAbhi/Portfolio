import ExitAnimation from "../component/FloatingNav";
import { TextRoll } from "../components/ui/skiper-ui/skiper58";
import { GridBeams } from "../components/magicui/grid-beams";

const Contect = () => {
    return (
        <>
            <div>
                <div className='flex flex-col h-screen'>
                    <div className='flex sm:flex-row flex-col h-full '>
                        <div className='bg-red-500 sm:w-1/2 h-full'>
                            <div className='flex justify-center items-center h-full bg-[#171717]'>
                                <div className='flex flex-col items-center text-6xl text-slate-200 mt-10 mb-10 ml-10'>Let me help you get an unfair advantage. <br /> <span className='text-sm mt-5'>[Reach out however you like—I’ll be there. Unless I’m gaming, in which case, I’ll reply after the match 😅]
                                </span>
                                </div>
                            </div>
                        </div>
                        <div className='sm:w-1/2 h-full'>
                            <div className=' h-full flex flex-col justify-center bg-[#171717] text-slate-300 text-5xl ml-5 '>
                                <a href="https://github.com/Codeby-Abhi" target="_blank"><TextRoll className="text-5xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold hover:text-[#171717] hover:bg-slate-300">GITHUB</TextRoll></a>
                                <a href="https://www.linkedin.com/in/abhi-shobhasana/" target="_blank"><TextRoll className="text-5xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold hover:text-[#171717] hover:bg-slate-300">LINKEDIN</TextRoll></a>
                                <a href="mailto:abhi.shobhasana@gmail.com" target="_blank"><TextRoll className="text-5xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold hover:text-[#171717] hover:bg-slate-300">EMAIL</TextRoll></a>
                            </div>
                        </div>
                    </div>
                    <div className='w-full bottom-1 h-40 rotate-180 '>
                        <GridBeams
                            gridSize={0}
                            gridColor="rgba(12, 12, 12, 0.2)"
                            rayCount={20}
                            rayOpacity={1.5}
                            raySpeed={1.5}
                            rayLength="50vh"
                            gridFadeStart={5}
                            gridFadeEnd={90}
                            className="h-full w-full"
                        >
                            <div className="flex h-1/2 items-center justify-center bg-gradient-to-t from-[#171717] to-transparent">
                                <div className="text-center space-y-6 mt-50 flex items-end">
                                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight rotate-180">
                                    </h1>
                                </div>
                            </div>
                        </GridBeams>
                    </div>
                </div>

            </div>
            <ExitAnimation />
        </>
    )
}

export default Contect