# Modal Interaction Flow

This diagram illustrates the logic flow when a user interacts with a node to open the detail modal.

```mermaid
sequenceDiagram
    participant User
    participant DOM as DOM (#nodes-layer)
    participant JS as Main.js (Event Delegation)
    participant ModalJS as Modal.js
    participant CSS as CSS Transitions

    User->>DOM: Click on Node (.node-container)
    DOM->>JS: Event Bubbles up to #nodes-layer
    
    Note over JS: Listener checks e.target.closest('.node-container')
    
    JS->>JS: Get data-id from Node
    JS->>JS: Find Node Data in DB
    JS->>ModalJS: Call openModal(node)
    
    activate ModalJS
    ModalJS->>DOM: Populate #m-title, #m-summary, etc.
    ModalJS->>DOM: Add .active class to #detail-modal
    deactivate ModalJS
    
    Note over CSS: #detail-modal.active triggers transitions
    
    CSS->>DOM: Opacity: 0 -> 1 (Fade In)
    CSS->>DOM: Backdrop-filter: blur(8px) (Glass Effect)
    CSS->>DOM: .modal-box Transform: scale(0.95) -> scale(1) (Zoom In)
    
    User->>DOM: View Modal Content
    
    User->>DOM: Click Close Button (#close-modal-btn)
    DOM->>ModalJS: Trigger closeModal()
    
    activate ModalJS
    ModalJS->>DOM: Remove .active class from #detail-modal
    deactivate ModalJS
    
    CSS->>DOM: Opacity: 1 -> 0 (Fade Out)
    CSS->>DOM: .modal-box Transform: scale(1) -> scale(0.95) (Zoom Out)
    CSS->>DOM: pointer-events: none (Click-through)
```

## Key Technical Components

1.  **Event Delegation**: We attach a single click listener to `#nodes-layer` instead of every single node. This improves performance.
2.  **State Management**: The `openModal` function populates the DOM elements with data from the clicked node.
3.  **CSS Transitions**: The actual animation is handled by CSS when the `.active` class is added/removed.
    *   `opacity`: Controls visibility.
    *   `backdrop-filter`: Creates the glass blur effect.
    *   `transform: scale()`: Creates the zoom in/out effect.
