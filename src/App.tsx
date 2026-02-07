import { useState, useEffect, useCallback } from 'react';
import HeapTree from './components/HeapTree';
import AddPersonForm from './components/AddPersonForm';
import ControlPanel from './components/ControlPanel';
import type { Person, VisualizationStep } from './types/animationTypes';
import {
  INITIAL_DATASET,
  buildMaxHeap,
  insert,
  extractMax
} from './utils/heapUtils';

function App() {
  const [heap, setHeap] = useState<Person[]>([]);
  const [sortedList, setSortedList] = useState<Person[]>([]);
  const [nextPersonId, setNextPersonId] = useState<number>(31);

  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);
  const [comparingIndices, setComparingIndices] = useState<number[]>([]);
  const [sortSteps, setSortSteps] = useState<VisualizationStep[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);

  const [isSorting, setIsSorting] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [sortComplete, setSortComplete] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  useEffect(() => {
    const initialHeap = buildMaxHeap([...INITIAL_DATASET]);
    setHeap(initialHeap);
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  const toggleTheme = useCallback(() => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const exportSortedList = useCallback(() => {
    if (sortedList.length === 0) return;

    const dataStr = JSON.stringify(sortedList);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.style.display = 'none';
    link.href = url;
    link.download = 'sorted_heap_data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 100);
  }, [sortedList]);

  const handleAddPerson = useCallback((weight: number) => {
    const newPerson: Person = { personId: nextPersonId, weight };
    const result = insert(heap, newPerson);

    if (result.steps.length > 0) {
      setSortSteps(result.steps);
      setCurrentStep(0);
      setIsAnimating(true);
      setIsAutoPlaying(true);
    } else {
      setHeap(result.finalHeap);
    }
    setSortComplete(false);
    setNextPersonId(id => id + 1);
  }, [heap, nextPersonId]);

  const generateSortSteps = useCallback((initialHeap: Person[]): VisualizationStep[] => {
    const steps: VisualizationStep[] = [];
    let currentHeap = [...initialHeap];

    while (currentHeap.length > 0) {
      const result = extractMax(currentHeap);
      if (result.extractedPerson) {
        steps.push(...result.steps);
        currentHeap = result.finalHeap;
      }
    }
    return steps;
  }, []);

  const handleStartSort = useCallback(() => {
    const steps = generateSortSteps(heap);
    setSortSteps(steps);
    setCurrentStep(0);
    setIsSorting(true);
    setIsAnimating(true);
    setIsAutoPlaying(true);
    setSortComplete(false);
    setSortedList([]);
  }, [heap, generateSortSteps]);

  const handleNextStep = useCallback(() => {
    if (currentStep < sortSteps.length) {
      const step = sortSteps[currentStep];

      setHeap(step.heap);
      setHighlightedIndices(step.highlightedIndices);
      setComparingIndices(step.isComparingIndices);

      if (step.type === 'extract' && step.extractedPerson) {
        setSortedList(prev => [...prev, step.extractedPerson!]);
      }

      const nextIdx = currentStep + 1;
      setCurrentStep(nextIdx);

      if (nextIdx >= sortSteps.length) {
        setSortComplete(true);
        setIsSorting(false);
        setIsAnimating(false);
        setIsAutoPlaying(false);

        setTimeout(() => {
          setHighlightedIndices([]);
          setComparingIndices([]);
        }, 800);
      }
    }
  }, [currentStep, sortSteps]);

  useEffect(() => {
    if (isAutoPlaying && isAnimating && currentStep < sortSteps.length) {
      const timer = setTimeout(handleNextStep, 700);
      return () => clearTimeout(timer);
    } else if (isAutoPlaying && currentStep >= sortSteps.length) {
      setIsAutoPlaying(false);
      setIsSorting(false);
      setIsAnimating(false);
    }
  }, [isAutoPlaying, isSorting, isAnimating, currentStep, sortSteps.length, handleNextStep]);

  const handleAutoPlay = useCallback(() => {
    setIsAutoPlaying(prev => !prev);
  }, []);

  const handleReset = useCallback(() => {
    const initialHeap = buildMaxHeap([...INITIAL_DATASET]);
    setHeap(initialHeap);
    setSortedList([]);
    setHighlightedIndices([]);
    setComparingIndices([]);
    setNextPersonId(31);
    setIsSorting(false);
    setSortSteps([]);
    setCurrentStep(0);
    setIsAutoPlaying(false);
    setSortComplete(false);
    setIsAnimating(false);
  }, []);

  return (
    <div className="app min-h-screen">
      <div className="layout-container">
        <header className="primary-header">
          <h1 className="gradient-text-primary text-3xl md:text-5xl flex items-center justify-center gap-3">
            <span className="hidden sm:inline">🌳</span>
            Max-Heap Visualizer
          </h1>
          <button
            className="absolute top-8 right-8 bg-transparent border border-border-color text-text-primary px-4 py-2 rounded-full font-semibold text-sm hover:bg-bg-card-hover hover:-translate-y-0.5 transition-all hidden md:block"
            onClick={toggleTheme}
          >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
          <button
            className="mt-4 md:hidden bg-transparent border border-border-color text-text-primary px-4 py-2 rounded-full font-semibold text-sm hover:bg-bg-card-hover transition-all"
            onClick={toggleTheme}
          >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        <div className="card-container mb-8">
          <div className="flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl gradient-text-secondary mb-6">Binary Heap Tree</h2>
            <HeapTree
              heap={heap}
              highlightedIndices={highlightedIndices}
              isComparingIndices={comparingIndices}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1000px] mx-auto items-start">
          <AddPersonForm
            onAddPerson={handleAddPerson}
            disabled={isAnimating}
          />
          <ControlPanel
            onStartSort={handleStartSort}
            onNextStep={handleNextStep}
            onAutoPlay={handleAutoPlay}
            onReset={handleReset}
            onExport={exportSortedList}
            isSorting={isSorting}
            isAnimating={isAnimating}
            isAutoPlaying={isAutoPlaying}
            sortComplete={sortComplete}
            sortedList={sortedList}
            currentStep={currentStep}
            totalSteps={sortSteps.length}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
