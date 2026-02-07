# Max-Heap Visualizer

An interactive React application to visualize Binary Max-Heap operations, including insertion, heapification, and the complete Heap Sort algorithm.

## 🚀 Getting Started

To run the application locally, follow these steps:

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## ✨ Features Implemented

- **Interactive Binary Heap Tree**: A responsive SVG-based visualization of the heap structure.
- **Dynamic Insertions**: Add new elements (weight in kg) and watch the "Heapify Up" process in real-time.
- **Step-by-Step Heap Sort**: Visualize the "Extract Max" operation recurringly until the entire dataset is sorted.
- **Animation Controls**: Pause, Auto-Play, or manually step through each visualization frame.
- **Export Functionality**: Download the final sorted list as a JSON file.
- **Theming**: Support for both Dark and Light modes.

## 📸 Visual Demonstrations

### Initial State
The application starts with a pre-configured dataset of 30 persons, automatically built into a valid Max-Heap.

![Initial Heap Tree](docs/screenshots/initial_heap.png)

### Adding a New Person
When a new person is added, the tree animates the insertion at the last position followed by the swaps required to restore the Max-Heap property.

![Adding a Person](docs/recordings/add_person.gif)

### Heap Sort in Progress
Watch the root element being extracted and the last element heapified down, building a sorted list in real-time.

![Heap Sort Steps](docs/recordings/heap_sort.gif)

### Final Sorted Result
Once all elements are extracted, the final sorted list is displayed with an option to export.

![Final Sorted List](docs/screenshots/final_sorted.png)
