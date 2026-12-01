# AlgoVerse

### Interactive Data Structures, Algorithm Visualization and Performance Benchmarking Platform

AlgoVerse is an interactive web-based platform designed to explore, visualize, and analyze the behavior of data structures and algorithms. It combines step-by-step execution tracing, interactive experiments, theoretical complexity analysis, and empirical performance benchmarking within a unified dashboard.

The platform enables users to understand how algorithms process data, compare different implementations, observe internal operations, and evaluate performance under varying input conditions.

---

## Key Features

- Interactive visualization of 19 algorithm and data structure implementations.
- Step-by-step execution tracing.
- Real-time visualization of internal data structures.
- Time and space complexity analysis.
- Operation counting and logical storage analysis.
- Custom input datasets and predefined input patterns.
- Hash collision detection and resolution.
- Heap insertion and deletion operations.
- Tree rotations, node splitting, recoloring, and searching.
- Graph traversal, shortest-path analysis, and cycle detection.
- Experimental performance benchmarking.
- Algorithm comparison across multiple input sizes.
- CSV export of benchmark results.
- Modern and responsive dashboard.
- Offline execution without external APIs.
- Automated algorithm correctness tests.

---

## Algorithms and Data Structures

### Hashing

Explore different hashing techniques, collision-resolution strategies, and dynamic hash table behavior.

| Algorithm | Description |
|---|---|
| Separate Chaining | Resolves collisions by storing multiple keys within individual buckets. |
| Linear Probing | Searches sequentially for an available position when a collision occurs. |
| Quadratic Probing | Uses quadratic increments to locate available positions. |
| Double Hashing | Uses a secondary hash function to determine the probing interval. |
| Rehashing | Expands the hash table and redistributes existing keys. |
| Universal Hashing | Demonstrates a reproducible hash function selected from a universal family. |
| Extendible Hashing | Uses dynamic directories and bucket splitting to accommodate growing datasets. |

**Supported analysis:**

- Key insertion
- Hash index calculation
- Collision counting
- Probe sequences
- Hash table expansion
- Bucket splitting
- Operation counting
- Storage utilization

### Heaps and Priority Queues

Visualize priority-based data structures and observe how elements are organized and retrieved.

| Data Structure | Description |
|---|---|
| Min Heap | Maintains the smallest element at the root. |
| Max Heap | Maintains the largest element at the root. |
| Binomial Queue | Organizes elements using a collection of binomial trees. |
| Fibonacci-Style Heap | Demonstrates lazy insertion and consolidation during minimum-element removal. |

**Supported analysis:**

- Heap construction
- Element insertion
- Percolation
- Root deletion
- Heap consolidation
- Element removal order
- Operation counting
- Logical storage analysis

### Trees

Explore balanced search trees and multiway tree structures through interactive visualization.

| Data Structure | Description |
|---|---|
| AVL Tree | Maintains height balance through tree rotations. |
| Red-Black Tree | Maintains balance using node colors, rotations, and recoloring through a left-leaning implementation. |
| B-Tree | Organizes multiple keys within nodes and maintains balance through node splitting. |
| 2–3 Tree | Maintains balanced search paths using nodes containing one or two keys. |

**Supported analysis:**

- Node insertion
- Element searching
- AVL node deletion
- Left and right rotations
- Tree balancing
- Node splitting
- Recoloring
- Operation counting
- Storage analysis

### Graph Algorithms

Analyze directed graphs, shortest paths, dependency ordering, and cycle detection.

| Algorithm | Description |
|---|---|
| Dijkstra's Algorithm | Computes shortest paths in graphs with non-negative edge weights. |
| Bellman-Ford Algorithm | Computes shortest paths with support for negative edge weights and reachable negative-cycle detection. |
| Floyd-Warshall Algorithm | Computes shortest paths between all pairs of vertices. |
| Topological Sort | Determines a valid dependency ordering for directed acyclic graphs and detects cycles. |

**Supported analysis:**

- Directed weighted graph visualization
- Vertex and edge processing
- Distance updates
- Edge relaxation
- Shortest-path computation
- Negative-cycle detection
- Directed-cycle detection
- Dependency ordering

---

## Execution Trace

AlgoVerse provides detailed execution traces to explain how algorithms process input data.

The execution trace helps users understand:

- Intermediate algorithm states.
- Key comparisons and transformations.
- Changes to data structures.
- Collision-resolution sequences.
- Tree balancing operations.
- Heap restructuring.
- Graph distance updates.
- Final execution results.

This approach makes complex algorithm behavior easier to understand beyond simply observing the final output.

---

## Complexity Analysis

The platform provides theoretical complexity information alongside experimental execution metrics.

### Time Complexity

Time complexity describes how the computational requirements of an algorithm grow as the input size increases.

AlgoVerse presents relevant theoretical bounds for the implemented algorithms and their supported operations.

### Space Complexity

Space complexity describes the storage requirements of an algorithm relative to its input size.

The platform also reports logical storage units to help users compare the structural storage requirements of different implementations.

### Execution Metrics

| Metric | Description |
|---|---|
| Execution Time | Measured runtime of an algorithm. |
| Operations | Implementation-specific count of computational events. |
| Storage Units | Logical entries, nodes, or slots used by a data structure. |
| Trace Steps | Recorded intermediate execution states. |
| Time Complexity | Theoretical computational growth rate. |
| Space Complexity | Theoretical storage growth rate. |

Operation counts are not exact CPU instruction counts, and storage units do not represent measured memory consumption in bytes.

---

## Benchmark Studio

Benchmark Studio is an experimental performance analysis environment that allows users to compare algorithms under controlled input conditions.

Users can select algorithm categories, dataset sizes, and input patterns to investigate how different implementations behave as computational workloads increase.

### Benchmarking Features

- Multiple input sizes.
- Reproducible seeded datasets.
- Identical input conditions for algorithms within a comparison.
- Automated execution and performance measurement.
- Comparative performance visualization.
- Operation-count analysis.
- Logical storage comparison.
- Detailed experimental results.
- CSV export for further analysis and documentation.

### Benchmark Methodology

Each benchmark performs one warm-up execution followed by five timed repetitions. The median execution time is reported to reduce the influence of isolated timing fluctuations.

Different data structures are evaluated using workloads appropriate to their operations.

| Category | Benchmark Workload |
|---|---|
| Hashing | Insert keys and evaluate collision-resolution behavior. |
| Heaps | Construct heaps and remove elements until drained. |
| Trees | Construct trees through repeated insertion. |
| Graphs | Execute the selected graph algorithm on generated datasets. |

Graph benchmarking supports sparse and dense directed acyclic graph datasets.

Benchmark results depend on browser performance, hardware configuration, input characteristics, and implementation details. Theoretical complexity bounds describe growth rates rather than exact execution times.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Application server and local execution environment |
| Flask | Web application serving |
| JavaScript | Algorithm implementations and interactive functionality |
| HTML5 | Dashboard structure |
| CSS3 | Responsive interface and visual styling |
| Node.js | Automated algorithm testing |
| CSV | Experimental result export |

All data structures and algorithms are implemented directly in JavaScript without requiring third-party visualization libraries.

---

## System Architecture

AlgoVerse follows a lightweight client-server architecture.

```text
User Interface
      |
      v
Input Configuration
      |
      v
Algorithm Execution Engine
      |
      +-------------------------+
      |                         |
      v                         v
Execution Trace          Performance Metrics
      |                         |
      v                         v
Data Structure           Complexity Analysis
Visualization                   |
      |                         |
      +------------+------------+
                   |
                   v
           Results Dashboard
                   |
                   v
              CSV Export
```

Python serves the application locally, while algorithm execution, visualization, and benchmarking are performed within the browser.

---

## Project Structure

```text
AlgoVerse/
|
|-- app.py
|-- requirements.txt
|-- start.cmd
|-- README.md
|-- .gitignore
|
|-- static/
|   |-- index.html
|   |-- style.css
|   |-- algorithms.js
|   |-- app.js
|
|-- tests/
    |-- algorithms.test.js
```

### File Descriptions

| File | Purpose |
|---|---|
| app.py | Starts the local application server. |
| requirements.txt | Contains Python dependencies. |
| start.cmd | Provides a Windows startup script. |
| index.html | Defines the dashboard interface. |
| style.css | Contains the application styling. |
| algorithms.js | Implements data structures and algorithms. |
| app.js | Handles dashboard interactions, visualization, and benchmarking. |
| algorithms.test.js | Contains automated algorithm correctness tests. |

---

## Installation and Setup

### Prerequisites

- Python 3.10 or later.
- A modern web browser such as Google Chrome or Microsoft Edge.
- Node.js 18 or later for running automated tests.

### Method 1: Quick Start on Windows

1. Download the repository as a ZIP file.
2. Extract the downloaded ZIP.
3. Open the AlgoVerse project folder.
4. Double-click `start.cmd`.
5. Open the application in your browser.

Application URL:

http://127.0.0.1:5000

### Method 2: Run Using Python

Open Command Prompt inside the project folder and execute:

```bash
py app.py
```

Open the following URL in your browser:

```text
http://127.0.0.1:5000
```

### Method 3: Run Using Flask

Create a virtual environment:

```bash
py -m venv .venv
```

Activate the environment on Windows:

```cmd
.venv\Scripts\activate
```

Install the required dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the application:

```bash
python app.py
```

Open http://127.0.0.1:5000 in your browser.

The application uses Flask when available and falls back to Python's standard-library local server when Flask is not installed.

Press `Ctrl+C` in the terminal to stop the application.

---

## How to Use

1. Launch the AlgoVerse dashboard.
2. Select a data structure or algorithm category.
3. Choose an algorithm implementation.
4. Configure the input data and available operations.
5. Execute the selected algorithm.
6. Observe the visualization and execution trace.
7. Review the operation count, storage units, and complexity information.
8. Open Benchmark Studio to compare performance across different input sizes.
9. Export experimental results as CSV when required.

---

## Automated Testing

AlgoVerse includes automated tests for evaluating the correctness of its algorithm implementations.

Ensure Node.js 18 or later is installed.

Open Command Prompt in the project directory and execute:

```bash
node tests/algorithms.test.js
```

The test suite helps verify algorithm behavior and identify implementation errors.

---

## Applications

AlgoVerse can be used for:

- Data structures and algorithms education.
- Algorithm performance analysis.
- Experimental complexity analysis.
- Computer science research demonstrations.
- Technical interview preparation.
- Algorithm implementation practice.
- Comparative data structure studies.
- Academic laboratory experiments.
- Performance benchmarking and documentation.

---

## Implementation Limitations

- The Fibonacci-style heap demonstrates insertion, consolidation, and delete-min operations. Decrease-key and cascading cuts are not implemented.
- Red-black trees, B-trees, and 2–3 trees support insertion and searching but do not implement deletion in the current version.
- Universal hashing demonstrates a fixed, reproducible member of a universal hash family.
- Extendible hashing limits directory depth to 12 to prevent excessive browser memory allocation and uses overflow storage at that limit.
- Quadratic probing may fail to locate an available slot even when unused slots remain. Such unplaced keys are reported by the visualization.
- Operation counts represent implementation-specific events rather than exact machine instructions.
- Logical storage units are not equivalent to physical memory usage.
- Experimental runtime depends on hardware and browser performance.

---

## Privacy and Offline Support

AlgoVerse operates locally without requiring external APIs, cloud services, or API keys.

Algorithm execution and input processing take place within the browser. User-provided datasets remain local to the application.

---

## Future Enhancements

- Additional sorting and searching algorithms.
- Advanced graph algorithms.
- Minimum spanning tree visualization.
- Complete Fibonacci heap operations.
- Additional balanced tree deletion operations.
- Interactive animation playback controls.
- Advanced benchmark comparison reports.
- Memory consumption profiling.
- Custom dataset import.
- Additional algorithm correctness and performance tests.

---

## Project Highlights

- 19 algorithm and data structure implementations.
- Four major data structure and algorithm categories.
- Interactive execution visualization.
- Detailed algorithm execution tracing.
- Theoretical and experimental complexity analysis.
- Reproducible performance benchmarking.
- Automated correctness testing.
- CSV result export.
- Lightweight and offline-compatible architecture.

---

**AlgoVerse — Visualize. Execute. Analyze. Compare.**

Exploring the behavior and performance of data structures and algorithms through interactive visualization and experimental analysis.
