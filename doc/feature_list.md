# Marketing Atlas - Feature List

## 1. Multi-View System
The application supports multiple distinct layouts to visualize the same dataset in different ways.

*   **Galaxy View**: A radial, force-directed graph ideal for exploring connections and the central hub.
*   **Bento Grid**: A structured, card-based grid layout grouped by clusters (e.g., Strategy, Tactics).
*   **Pyramid View (V7)**: A hierarchical tree diagram with "Mindset", "Tactics", and "Ops" pillars.
*   **News Feed**: A vertical scrolling list optimized for mobile reading.
*   **Carousel**: A horizontal snap-scrolling view for quick browsing.

## 2. Interactive UI
*   **Glassmorphism**: Premium frosted glass effects on cards and modals.
*   **Smart Toggles**: Ability to hide/show icons, summaries, and types to reduce clutter.
*   **Device Switching**: Toggle between PC and Mobile modes to simulate different screen sizes.
*   **Theme Toggle**: Switch between Light (default) and Dark modes.
*   **Detail Modal**: A rich, glass-effect modal showing detailed content, resources, and connections.
*   **Explore Button**: A "Dive In" button to navigate deeper into the hierarchy from any node.

## 3. Data Logic
*   **Context-Aware Sorting**: Nodes are sorted based on a `bias` score relative to their parent context (e.g., "MKT", "4PS", "DIG").
*   **Hierarchy Scaling**: Visual elements scale automatically based on their level (L1 > L2 > L3).
*   **Markdown Source**: All content is managed via Markdown files with rich YAML frontmatter.

## 4. Navigation
*   **Pan & Zoom**: Smooth pan and zoom controls in Galaxy and Pyramid views.
*   **History Stack**: Remembers navigation path for the "Back" button.
*   **Deep Linking**: (Planned) Ability to link directly to specific nodes.
