import React from 'react';
import type { Person } from '../types/animationTypes';

interface HeapNodeProps {
    person: Person;
    x: number;
    y: number;
    isHighlighted: boolean;
    isExtracted: boolean;
    isComparing?: boolean;
}

const HeapNode: React.FC<HeapNodeProps> = ({ person, x, y, isHighlighted, isExtracted, isComparing }) => {
    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const isMobile = screenWidth < 480;
    const isTablet = screenWidth >= 480 && screenWidth < 768;

    const nodeRadius = isMobile ? 25 : isTablet ? 30 : 35;
    const idFontSize = isMobile ? 9 : isTablet ? 10 : 11;
    const weightFontSize = isMobile ? 11 : isTablet ? 12 : 14;
    const textYOffset = isMobile ? 6 : 8;

    const getCircleClass = () => {
        if (isExtracted) return "node-circle-extracted";
        if (isComparing) return "node-circle-comparing";
        if (isHighlighted) return "node-circle-highlighted";
        return "node-circle-base";
    };

    return (
        <g className="node-group" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <circle
                cx={0}
                cy={0}
                r={nodeRadius}
                className={getCircleClass()}
            />

            <text
                x={0}
                y={-textYOffset}
                textAnchor="middle"
                className="fill-white pointer-events-none select-none transition-none"
                fontSize={idFontSize}
                fontWeight="600"
            >
                ID: {person.personId}
            </text>

            <text
                x={0}
                y={textYOffset}
                textAnchor="middle"
                className="fill-white pointer-events-none select-none transition-none"
                fontSize={weightFontSize}
                fontWeight="700"
            >
                W: {person.weight}
            </text>
        </g>
    );
};

export default HeapNode;
