import React from 'react';
import type { Person } from '../types/animationTypes';

interface ControlPanelProps {
    onStartSort: () => void;
    onNextStep: () => void;
    onAutoPlay: () => void;
    onReset: () => void;
    onExport: () => void;
    isSorting: boolean;
    isAnimating: boolean;
    isAutoPlaying: boolean;
    sortComplete: boolean;
    sortedList: Person[];
    currentStep: number;
    totalSteps: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    onStartSort,
    onNextStep,
    onAutoPlay,
    onReset,
    onExport,
    isSorting,
    isAnimating,
    isAutoPlaying,
    sortComplete,
    sortedList,
    currentStep,
    totalSteps,
}) => {
    return (
        <div className="card-container h-fit">
            <div className="control-section">
                <h3 className="text-xl font-bold mb-6 gradient-text-secondary">Heap Operations</h3>
                <div className="flex flex-col gap-3">

                    {!isSorting && (
                        <button className="btn-primary" onClick={onStartSort} disabled={isAnimating}>
                            Run Heap Sort
                        </button>
                    )}

                    {isSorting && !sortComplete && (
                        <>
                            <button className="btn-secondary" onClick={onNextStep} disabled={isAutoPlaying}>
                                Next Step
                            </button>
                            <button
                                className={isAutoPlaying ? 'btn-danger' : 'btn-info'}
                                onClick={onAutoPlay}
                            >
                                {isAutoPlaying ? 'Pause' : 'Auto Play'}
                            </button>
                        </>
                    )}

                    <button className="btn-warning" onClick={onReset}>
                        Reset to Initial Dataset
                    </button>
                </div>

                {isSorting && (
                    <div className="mt-6 pt-6 border-t border-border-color">
                        <p className="text-text-secondary mb-3 font-semibold">Step {currentStep} of {totalSteps}</p>
                        <div className="w-full h-2 bg-bg-darker rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-primary transition-all duration-400"
                                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {sortedList.length > 0 && (
                <div className="mt-8 pt-8 border-t border-border-color">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-success">Sorted (In descending)</h3>
                        <button className="px-4 py-1.5 bg-gradient-primary text-white rounded-lg font-semibold text-sm hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-sm" onClick={onExport}>
                            Export JSON
                        </button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {sortedList.map((person, index) => (
                            <div key={person.personId} className="flex items-center gap-4 p-3 bg-bg-darker rounded-xl mb-2 border border-border-color animate-slideIn">
                                <span className="font-bold text-accent text-lg min-w-[40px]">#{index + 1}</span>
                                <span className="text-text-secondary text-sm">
                                    ID: {person.personId} | Weight: {person.weight} kg
                                </span>
                            </div>
                        ))}
                    </div>

                    {sortComplete && (
                        <div className="mt-4 p-4 bg-success/15 text-success rounded-xl border border-success/30 text-center font-semibold animate-fadeIn">
                            ✅ Heap sort complete! All {sortedList.length} people sorted.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ControlPanel;
