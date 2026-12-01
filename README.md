# AlgoVerse

An interactive visualization and experimental performance analysis platform for advanced data structures and algorithms. Covers Units 1–4 of the supplied DSA syllabus.

## Windows quick start

1. Extract all files from the ZIP.
2. Open the `AlgoVerse` folder and double-click `start.cmd`, or open CMD in the folder and run `py app.py`.
3. Open http://127.0.0.1:5000 in Chrome or Edge.
4. Stop the server with Ctrl+C.

Python 3.10+ is needed. No internet or API key is needed for the interface. The server uses Flask when installed, otherwise falls back to Python's standard-library local server. To use Flask explicitly, run:

```cmd
py -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
python app.py
```

## Modules

| Lab | Implementations | Demonstrations |
| --- | --- | --- |
| Hashing | Separate chaining, linear probing, quadratic probing, double hashing, rehashing, universal hashing, extendible hashing | Insert, probing, collisions, growth, bucket splitting |
| Heap | Min heap, max heap, binomial queue, Fibonacci-style lazy consolidation | Insert, percolate, delete-root, drain order |
| Tree | AVL, left-leaning red-black, B-tree (degree 2), 2–3 tree | Insert, search, AVL deletion, rotation, split, recoloring |
| Graph | Dijkstra, Bellman-Ford, Floyd-Warshall, topological sort | Directed weighted graphs, shortest distances, negative-cycle and DAG-cycle detection |

The Fibonacci-style demonstration models insertion and consolidation/delete-min; it does not implement decrease-key or cascading cuts. Red-black and multiway trees support insertion and lookup but not deletion in this release. Universal hashing demonstrates a fixed reproducible member of a universal family. Extendible hashing deliberately caps depth at 12 to avoid unbounded browser allocation and uses overflow storage at that cap. Quadratic probing can fail to find a slot even when unused slots exist; the visualization reports unplaced keys.

## Benchmark Studio

Select a lab, input sizes and a pattern. Each algorithm receives identical seeded inputs. The benchmark performs one warm-up and five timed repetitions, reporting the median. Heap workloads build and drain, trees build, hash tables insert, and graphs run the selected algorithm. Graph datasets support sparse and dense directed acyclic graphs. The operation count is an implementation-specific event counter, not an exact CPU instruction count. Storage units are logical entries/slots, not measured memory bytes. Runtime is browser-dependent; use larger sizes and repeated runs before drawing conclusions. Theoretical bounds describe standard operations and are not predictions of milliseconds. Export CSV for academic reports.

## Test suite

To test algorithm correctness, install Node.js (18+) and run:

```cmd
node tests\algorithms.test.js
```

JavaScript implements the data structures directly; no third-party visualization dependencies are required. Python serves the application locally. All inputs stay in the browser.
