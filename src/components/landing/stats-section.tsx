
"use client";

import React from 'react';
import { useInView } from 'react-intersection-observer';
import { animate, motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { BsPeopleFill } from "react-icons/bs";
import { FaAward, FaSmile, FaCalendarAlt } from "react-icons/fa";
import AnimateOnScroll from '../ui/animate-on-scroll';

const stats = [
    { value: 200, label: "Total Staff", suffix: "+", icon: BsPeopleFill },
    { value: 16, label: "Years Experience", suffix: "+", icon: FaAward },
    { value: 1000, label: "Happy Students", suffix: "+", icon: FaSmile },
    { value: 2009, label: "Founding Year", suffix: "", icon: FaCalendarAlt }
];

function Counter({ from, to, suffix }: { from: number, to: number, suffix: string }) {
    const nodeRef = React.useRef<HTMLSpanElement>(null);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    React.useEffect(() => {
        if (inView) {
            const node = nodeRef.current;
            if (!node) return;

            const controls = animate(from, to, {
                duration: 2,
                onUpdate(value) {
                    node.textContent = Math.round(value).toString();
                }
            });
            
            return () => controls.stop();
        }
    }, [inView, from, to]);

    return (
        <span ref={ref} className="flex items-center justify-center">
            <span ref={nodeRef}>{from}</span>
            {suffix}
        </span>
    );
}

export default function StatsSection() {
    return (
        <AnimateOnScroll>
            <div className="py-12 md:py-16">
                <div className="container mx-auto">
                    <motion.div 
                        className="shadow-lg rounded-2xl p-8 max-w-6xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10"
                        whileHover={{ scale: 1.02, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                <motion.div 
                                    key={stat.label} 
                                    className="flex flex-col items-center p-4 rounded-lg transition-all duration-300"
                                    whileHover={{ scale: 1.1, y: -10 }}
                                >
                                    <Icon className="h-10 w-10 text-accent mb-3" />
                                    <div className="text-4xl md:text-5xl font-bold text-primary">
                                        <Counter from={0} to={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <p className="text-sm md:text-base text-muted-foreground mt-2">{stat.label}</p>
                                </motion.div>
                            )})}
                        </div>
                    </motion.div>
                </div>
            </div>
        </AnimateOnScroll>
    );
}
