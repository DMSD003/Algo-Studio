import { useEffect } from "react";
import AlgoStudioText from "../Components/AlgoStudioText";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const About = () => {

    // Modify the title of the page
    useEffect(() => {
        document.title = "AlgoStudio - About";
    }, []);

    const navigate = useNavigate();

    // Handle navigation
    const handleBtnClick = () => {
        navigate("/visualiser");
    }

    return (
        <div className="about-page w-full text-purple-400 h-full flex flex-col items-center justify-center space-y-6">
            <AlgoStudioText />
            <motion.p
                className="text-center max-w-2xl text-lg md:text-xl lg:text-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                AlgoStudio is a platform dedicated to visualizing and understanding algorithms. Our mission is to make complex algorithms accessible and engaging for everyone, from students to professionals. Whether you're looking to learn new algorithms or simply want to see how they work in action, AlgoStudio has you covered. 
            </motion.p>
            <motion.button
                className="bg-purple-600 text-slate-950 font-bold py-2 px-4 rounded hover:bg-purple-500 transition-colors"
                onClick={handleBtnClick}
            >
                Explore Visualizer
            </motion.button>
        </div>
    );
}

export default About;