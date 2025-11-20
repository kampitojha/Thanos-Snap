'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';

interface Particle {
    id: number;
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    rotation: number;
    velocityX: number;
    velocityY: number;
    delay: number;
}

interface ThanosButtonProps {
    children: React.ReactNode;
    className?: string;
    onSnapComplete?: () => void;
}

export default function ThanosButton({
    children,
    className = '',
    onSnapComplete
}: ThanosButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isSnapping, setIsSnapping] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);
    const [buttonHidden, setButtonHidden] = useState(false);

    const handleSnap = async () => {
        if (!buttonRef.current || isSnapping) return;

        setIsSnapping(true);

        try {
            // Capture the button as canvas with lower scale for better performance
            const canvas = await html2canvas(buttonRef.current, {
                backgroundColor: null,
                scale: 1, // Reduced from 2 to 1 for faster capture
                logging: false,
            });

            const buttonRect = buttonRef.current.getBoundingClientRect();

            // Create fewer, larger particles for better performance
            const particleSize = 12; // Increased from 8 to 12
            const cols = Math.ceil(canvas.width / particleSize);
            const rows = Math.ceil(canvas.height / particleSize);
            const ctx = canvas.getContext('2d');

            if (!ctx) return;

            const newParticles: Particle[] = [];
            let particleId = 0;

            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const x = col * particleSize;
                    const y = row * particleSize;

                    // Get image data for this particle
                    const imageData = ctx.getImageData(x, y, particleSize, particleSize);

                    // Check if particle has visible pixels
                    let hasVisiblePixels = false;
                    let r = 0, g = 0, b = 0, count = 0;

                    for (let i = 0; i < imageData.data.length; i += 4) {
                        if (imageData.data[i + 3] > 50) { // Alpha threshold
                            hasVisiblePixels = true;
                            r += imageData.data[i];
                            g += imageData.data[i + 1];
                            b += imageData.data[i + 2];
                            count++;
                        }
                    }

                    if (hasVisiblePixels && count > 0) {
                        // Calculate average color instead of storing image data
                        r = Math.floor(r / count);
                        g = Math.floor(g / count);
                        b = Math.floor(b / count);

                        newParticles.push({
                            id: particleId++,
                            x: buttonRect.left + x,
                            y: buttonRect.top + y,
                            width: particleSize,
                            height: particleSize,
                            color: `rgb(${r}, ${g}, ${b})`,
                            rotation: Math.random() * 360,
                            velocityX: (Math.random() - 0.5) * 150,
                            velocityY: Math.random() * -200 - 50,
                            delay: Math.random() * 0.1, // Stagger animation slightly
                        });
                    }
                }
            }

            setParticles(newParticles);
            setButtonHidden(true);

            // Clean up after animation
            setTimeout(() => {
                setParticles([]);
                setIsSnapping(false);
                if (onSnapComplete) onSnapComplete();
            }, 2000);

        } catch (error) {
            console.error('Error creating snap effect:', error);
            setIsSnapping(false);
        }
    };

    return (
        <>
            <button
                ref={buttonRef}
                onClick={handleSnap}
                className={`${className} ${buttonHidden ? 'invisible' : ''}`}
                disabled={isSnapping}
                suppressHydrationWarning
            >
                {children}
            </button>

            <AnimatePresence>
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        initial={{
                            position: 'fixed',
                            left: particle.x,
                            top: particle.y,
                            width: particle.width,
                            height: particle.height,
                            opacity: 1,
                            rotate: particle.rotation,
                            backgroundColor: particle.color,
                        }}
                        animate={{
                            x: particle.velocityX,
                            y: particle.velocityY,
                            opacity: 0,
                            rotate: particle.rotation + (Math.random() - 0.5) * 180,
                            scale: 0.3,
                        }}
                        transition={{
                            duration: 1.2 + Math.random() * 0.3,
                            ease: [0.25, 0.46, 0.45, 0.94],
                            delay: particle.delay,
                        }}
                        style={{
                            pointerEvents: 'none',
                            zIndex: 9999,
                            willChange: 'transform, opacity',
                        }}
                    />
                ))}
            </AnimatePresence>
        </>
    );
}
