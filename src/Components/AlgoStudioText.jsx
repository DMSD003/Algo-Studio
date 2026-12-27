import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function AlgoStudioText() {
    const scrambledLetters = [
        {id: "S", char: "S"},
        {id: "A", char: "A"},
        {id: "l", char: "l"},
        {id: "i", char: "i"},
        {id: "o", char: "o"},
        {id: "g", char: "g"},
        {id: "o2", char: "o"},
        {id: "t", char: "t"},
        {id: "u", char: "u"},
        {id: "d", char: "d"},
    ]


    const [ letters, setLetters] = useState(scrambledLetters);

    useEffect(() => {
        const timeout = setTimeout(() => {
            const correctOrderIds = ["A", "l", "g", "o", "S", "t", "u", "d", "i", "o2"];

            const sorted = [...scrambledLetters].sort((a, b) => {
                return correctOrderIds.indexOf(a.id) - correctOrderIds.indexOf(b.id);
            });

            setLetters(sorted);
        }, 1500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="algo-studio-text text-purple-400 font-bold flex space-x-1 select-none text-5xl md:text-6xl lg:text-7xl">
            {letters.map(letter => (
                <motion.span
                    key={letter.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "tween", ease: [0.25, 1, 0.5, 1], duration: 5, delay: 0.3, stiffness: 120, damping: 15 }}
                >
                    {letter.char}
                </motion.span>
            ))}
        </div>
    );
}