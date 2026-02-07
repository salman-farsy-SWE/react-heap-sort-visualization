import React from 'react';
import type { Person } from '../types/animationTypes';
import HeapNode from './HeapNode';

interface HeapTreeProps {
    heap: Person[];
    highlightedIndices: number[];
    isComparingIndices?: number[];
    extractedIndices?: number[];
}

interface NodePosition {
    x: number;
    y: number;
    index: number;
}

const HeapTree: React.FC<HeapTreeProps> = ({
    heap,
    highlightedIndices,
    isComparingIndices = [],
    extractedIndices = []
}) => {
    const getHeapDepth = (n: number) => {
        return n > 0 ? Math.floor(Math.log2(n)) : 0;
    };

    const treeDepth = getHeapDepth(heap.length);
    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const isMobile = screenWidth < 480;
    const isTablet = screenWidth >= 480 && screenWidth < 768;

    const nodeGap = isMobile ? 55 : isTablet ? 65 : 75;
    const levelHeight = isMobile ? 70 : isTablet ? 85 : 100;

    const treeFullBreadth = Math.pow(2, treeDepth);
    const minWidth = isMobile ? 350 : isTablet ? 600 : 1000;
    const calculatedWidth = treeFullBreadth * nodeGap;

    const svgWidth = Math.max(minWidth, calculatedWidth);
    const svgHeight = (treeDepth + 1) * levelHeight + (isMobile ? 100 : 120);

    const calculatePositions = (): NodePosition[] => {
        if (heap.length === 0) return [];

        const positions: NodePosition[] = [];

        for (let i = 0; i < heap.length; i++) {
            const level = Math.floor(Math.log2(i + 1));
            const positionInLevel = i - (Math.pow(2, level) - 1);

            const nodesInLevel = Math.pow(2, level);
            const levelWidth = svgWidth / nodesInLevel;
            const x = (positionInLevel + 0.5) * levelWidth;
            const y = level * levelHeight + (isMobile ? 50 : 70);

            positions.push({ x, y, index: i });
        }

        return positions;
    };

    const positions = calculatePositions();

    const renderLines = () => {
        const lines: React.ReactElement[] = [];

        positions.forEach((pos, index) => {
            const leftChildIndex = 2 * index + 1;
            const rightChildIndex = 2 * index + 2;

            if (leftChildIndex < positions.length) {
                const childPos = positions[leftChildIndex];
                const isHighlighted = highlightedIndices.includes(index) || highlightedIndices.includes(leftChildIndex);

                lines.push(
                    <line
                        key={`line-left-${index}`}
                        x1={pos.x}
                        y1={pos.y}
                        x2={childPos.x}
                        y2={childPos.y}
                        stroke={isHighlighted ? 'var(--accent)' : 'var(--primary)'}
                        strokeWidth={isHighlighted ? '3' : '2'}
                        className="transition-all duration-400"
                        style={{ filter: isHighlighted ? 'drop-shadow(0 0 8px var(--accent))' : 'none' }}
                    />
                );
            }

            if (rightChildIndex < positions.length) {
                const childPos = positions[rightChildIndex];
                const isHighlighted = highlightedIndices.includes(index) || highlightedIndices.includes(rightChildIndex);

                lines.push(
                    <line
                        key={`line-right-${index}`}
                        x1={pos.x}
                        y1={pos.y}
                        x2={childPos.x}
                        y2={childPos.y}
                        stroke={isHighlighted ? 'var(--accent)' : 'var(--primary)'}
                        strokeWidth={isHighlighted ? '3' : '2'}
                        className="transition-all duration-400"
                        style={{ filter: isHighlighted ? 'drop-shadow(0 0 8px var(--accent))' : 'none' }}
                    />
                );
            }
        });

        return lines;
    };

    if (heap.length === 0) {
        return (
            <div className="p-16 text-center text-text-muted text-xl animate-fadeIn">
                <p>Heap is empty</p>
            </div>
        );
    }

    return (
        <div className="tree-container">
            <svg width={svgWidth} height={svgHeight} className="block m-auto flex-shrink-0 overflow-visible">
                <defs>
                    <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: 'var(--node-gradient-start)', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: 'var(--node-gradient-end)', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>

                <g className="lines-group">
                    {renderLines()}
                </g>

                <g className="nodes-group">
                    {positions.map((pos) => (
                        <HeapNode
                            key={`node-${heap[pos.index].personId}`}
                            person={heap[pos.index]}
                            x={pos.x}
                            y={pos.y}
                            isHighlighted={highlightedIndices.includes(pos.index)}
                            isComparing={isComparingIndices.includes(pos.index)}
                            isExtracted={extractedIndices.includes(pos.index)}
                        />
                    ))}
                </g>
            </svg>
        </div>
    );
};

export default HeapTree;
