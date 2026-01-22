# Technical Decisions & Algorithm Design

## Circular Dependency Detection
To satisfy the requirement of preventing circular dependencies (e.g., A -> B -> C -> A), I implemented a **Directed Acyclic Graph (DAG)** validation approach.

### The Algorithm: Depth-First Search (DFS)
Before saving a new dependency in the database, the system performs a DFS traversal:
1. **Recursive Check**: When a user attempts to link Task A to Task B, the algorithm checks if Task A is already a dependency of Task B.
2. **Visited Set**: It maintains a "visited" list to track the path. If the current task being added is already in the ancestor path of the target task, a `ValidationError` is raised.
3. **Complexity**: This ensures the graph remains a DAG, preventing infinite loops in status updates and visualization.

## Visualization Choice: HTML5 Canvas
I chose **HTML5 Canvas** over SVG or standard HTML elements for the graph because:
- **Performance**: Canvas handles multiple nodes and connecting lines more efficiently in a single render pass.
- **Flexibility**: It allows for precise coordinate control, making it easier to draw connecting arrows between dependency circles.
- **Exportability**: It provides built-in support for converting the visualization to a PNG format.

## Data Fetching
Used **React Hooks (useEffect)** with the **Fetch API** to ensure data synchronization between the MySQL database and the UI without requiring page reloads.