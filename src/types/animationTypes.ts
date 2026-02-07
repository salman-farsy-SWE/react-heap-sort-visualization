export interface Person {
  personId: number;
  weight: number;
}

export interface VisualizationStep {
  heap: Person[];
  extractedPerson?: Person | null;
  highlightedIndices: number[];
  isComparingIndices: number[];
  heapSize: number;
  description: string;
  type: 'compare' | 'swap' | 'extract' | 'complete';
}

export interface HeapOperation {
  steps: VisualizationStep[];
  finalHeap: Person[];
  extractedPerson?: Person;
}
