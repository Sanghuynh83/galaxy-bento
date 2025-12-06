# Data Schema & YAML Guide

Each content file in `content/` must start with a YAML frontmatter block.

## Standard Template

```yaml
---
# == Core Props ==
id: "unique-id"          # Unique identifier (used for linking)
parent: "parent-id"      # ID of the parent node (null for root)
level: 2                 # Hierarchy level (1=Root, 2=Sector, 3=Outpost)
type: "Sector Hub"       # Display label for node type
cluster: "Cluster Name"  # Grouping for Bento Grid

# == Content Props ==
title: "Display Title"
subtitle: "Subtitle"
icon: "fa-icon-name"     # FontAwesome icon name (without fa-)
hexColor: "#RRGGBB"      # Main accent color
bentoSize: "Wide"        # Card size: Small, Wide, Large, Tall
summary: "Short description."

# == V7 Logic ==
pGroup: 1                # Pyramid Group (1=Mindset, 2=Tactics, 3=Ops). Only for L2.
sortingContext: "CTX"    # Context ID for sorting (e.g., BRAND, 4PS)
bias:                    # Multi-dimensional sorting score (0.0 - 1.0)
  CTX: 0.9
  MKT: 0.5

# == Connections ==
tags:                    # Keywords for filtering
  - "Tag1"
  - "Tag2"
landmarks: []            # Important sub-points (future use)
satellites: []           # Related nodes (future use)
crosslinks: []           # Links to other branches (future use)

# == Resources ==
resources:
  - name: "Resource Name"
    type: "book"         # book, course, website, tool
concepts:
  - "Concept 1"
  - "Concept 2"
---
```

## Understanding `bias`
The `bias` field allows a node to be ranked differently depending on the context.
*   **Format**: A dictionary where keys are context IDs and values are scores (0.0 to 1.0).
*   **Usage**: When viewing the "Digital Marketing" cluster, nodes with high `DIG` bias will appear first. When viewing the global "Marketing" map, nodes with high `MKT` bias appear first.
*   **Example**:
    ```yaml
    bias:
      DIG: 0.95  # Very important in Digital context
      MKT: 0.5   # Average importance in general Marketing context
    ```

## Separators
Use `# == Section Name ==` comments to organize the YAML for readability. This helps maintainers quickly find relevant properties.
