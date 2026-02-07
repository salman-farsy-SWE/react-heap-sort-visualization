import type { Person, HeapOperation, VisualizationStep } from '../types/animationTypes';

export const INITIAL_DATASET: Person[] = [
    { personId: 1, weight: 64 },
    { personId: 2, weight: 53 },
    { personId: 3, weight: 85 },
    { personId: 4, weight: 81 },
    { personId: 5, weight: 78 },
    { personId: 6, weight: 67 },
    { personId: 7, weight: 63 },
    { personId: 8, weight: 119 },
    { personId: 9, weight: 61 },
    { personId: 10, weight: 104 },
    { personId: 11, weight: 54 },
    { personId: 12, weight: 53 },
    { personId: 13, weight: 61 },
    { personId: 14, weight: 77 },
    { personId: 15, weight: 79 },
    { personId: 16, weight: 114 },
    { personId: 17, weight: 53 },
    { personId: 18, weight: 75 },
    { personId: 19, weight: 119 },
    { personId: 20, weight: 103 },
    { personId: 21, weight: 78 },
    { personId: 22, weight: 107 },
    { personId: 23, weight: 85 },
    { personId: 24, weight: 50 },
    { personId: 25, weight: 70 },
    { personId: 26, weight: 104 },
    { personId: 27, weight: 93 },
    { personId: 28, weight: 85 },
    { personId: 29, weight: 69 },
    { personId: 30, weight: 77 },
];

export const getParentIndex = (index: number): number => Math.floor((index - 1) / 2);
export const getLeftChildIndex = (index: number): number => 2 * index + 1;
export const getRightChildIndex = (index: number): number => 2 * index + 2;

export const heapifyUp = (heap: Person[], index: number): VisualizationStep[] => {
    const steps: VisualizationStep[] = [];
    let currentIndex = index;

    while (currentIndex > 0) {
        const parentIndex = getParentIndex(currentIndex);

        steps.push({
            heap: [...heap],
            highlightedIndices: [],
            isComparingIndices: [currentIndex, parentIndex],
            heapSize: heap.length,
            description: `Comparing Child (wt: ${heap[currentIndex].weight}) with Parent (wt: ${heap[parentIndex].weight})`,
            type: 'compare'
        });

        if (heap[currentIndex].weight > heap[parentIndex].weight) {
            [heap[currentIndex], heap[parentIndex]] = [heap[parentIndex], heap[currentIndex]];

            steps.push({
                heap: [...heap],
                highlightedIndices: [currentIndex, parentIndex],
                isComparingIndices: [],
                heapSize: heap.length,
                description: `Child is larger. Swapped with Parent.`,
                type: 'swap'
            });

            currentIndex = parentIndex;
        } else {
            steps.push({
                heap: [...heap],
                highlightedIndices: [],
                isComparingIndices: [],
                heapSize: heap.length,
                description: `Max-Heap property satisfied.`,
                type: 'complete'
            });
            break;
        }
    }

    return steps;
};

export const heapifyDown = (heap: Person[], index: number, heapSize?: number): VisualizationStep[] => {
    const steps: VisualizationStep[] = [];
    const size = heapSize ?? heap.length;
    let currentIndex = index;

    while (true) {
        const leftChildIndex = getLeftChildIndex(currentIndex);
        const rightChildIndex = getRightChildIndex(currentIndex);
        let largestIndex = currentIndex;

        const comparisonIndices = [currentIndex];
        if (leftChildIndex < size) comparisonIndices.push(leftChildIndex);
        if (rightChildIndex < size) comparisonIndices.push(rightChildIndex);

        if (comparisonIndices.length > 1) {
            steps.push({
                heap: [...heap],
                highlightedIndices: [],
                isComparingIndices: comparisonIndices,
                heapSize: size,
                description: `Checking children for Parent (wt: ${heap[currentIndex].weight})`,
                type: 'compare'
            });
        }

        if (leftChildIndex < size && heap[leftChildIndex].weight > heap[largestIndex].weight) {
            largestIndex = leftChildIndex;
        }

        if (rightChildIndex < size && heap[rightChildIndex].weight > heap[largestIndex].weight) {
            largestIndex = rightChildIndex;
        }

        if (largestIndex !== currentIndex) {
            [heap[currentIndex], heap[largestIndex]] = [heap[largestIndex], heap[currentIndex]];

            steps.push({
                heap: [...heap],
                highlightedIndices: [currentIndex, largestIndex],
                isComparingIndices: [],
                heapSize: size,
                description: `Swapped with larger child (wt: ${heap[currentIndex].weight})`,
                type: 'swap'
            });

            currentIndex = largestIndex;
        } else {
            steps.push({
                heap: [...heap],
                highlightedIndices: [],
                isComparingIndices: [],
                heapSize: size,
                description: `Max-Heap property satisfied.`,
                type: 'complete'
            });
            break;
        }
    }

    return steps;
};

export const insert = (heap: Person[], person: Person): HeapOperation => {
    const newHeap = [...heap, person];
    const steps = heapifyUp(newHeap, newHeap.length - 1);

    return {
        steps,
        finalHeap: steps.length > 0 ? steps[steps.length - 1].heap : newHeap
    };
};

export const extractMax = (heap: Person[]): HeapOperation => {
    if (heap.length === 0) {
        return { steps: [], finalHeap: [] };
    }

    if (heap.length === 1) {
        const extractedPerson = heap[0];
        return {
            steps: [{
                heap: [],
                extractedPerson,
                highlightedIndices: [0],
                isComparingIndices: [],
                heapSize: 0,
                description: `Extracted last person: ${extractedPerson.personId}`,
                type: 'extract'
            }],
            finalHeap: [],
            extractedPerson,
        };
    }

    const extractedPerson = heap[0];
    const currentHeap = [...heap];
    currentHeap[0] = currentHeap[currentHeap.length - 1];
    currentHeap.pop();

    const steps: VisualizationStep[] = [{
        heap: [...currentHeap],
        extractedPerson,
        highlightedIndices: [0],
        isComparingIndices: [],
        heapSize: currentHeap.length,
        description: `Extracted Max (ID: ${extractedPerson.personId}, Wt: ${extractedPerson.weight}). Moving last element to root.`,
        type: 'extract'
    }];

    const heapifySteps = heapifyDown(currentHeap, 0);
    steps.push(...heapifySteps);

    return {
        steps,
        finalHeap: steps[steps.length - 1].heap,
        extractedPerson,
    };
};

export const buildMaxHeap = (array: Person[]): Person[] => {
    const heap = [...array];

    const startIndex = Math.floor(heap.length / 2) - 1;

    for (let i = startIndex; i >= 0; i--) {
        heapifyDown(heap, i);
    }

    return heap;
};

export const isValidMaxHeap = (heap: Person[]): boolean => {
    for (let i = 0; i < heap.length; i++) {
        const leftChildIndex = getLeftChildIndex(i);
        const rightChildIndex = getRightChildIndex(i);

        if (leftChildIndex < heap.length && heap[i].weight < heap[leftChildIndex].weight) {
            return false;
        }

        if (rightChildIndex < heap.length && heap[i].weight < heap[rightChildIndex].weight) {
            return false;
        }
    }

    return true;
};
