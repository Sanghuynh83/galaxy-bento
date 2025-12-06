# Content Structure & Flow

This diagram illustrates the hierarchical relationship between the Map of Content (MOC) files in the `content/` directory.

```mermaid
graph TD
    %% Level 1: Central Hub
    Root[MOC - Quan Tri Marketing]:::L1

    %% Level 2: Pillars
    subgraph Strategy[Strategy Core]
        STP[MOC - Chien Luoc STP]:::L2
        Mix[MOC - Marketing Mix]:::L2
    end

    subgraph Customer[Customer & Brand]
        Brand[MOC - Thuong Hieu]:::L2
        Behavior[MOC - Hanh Vi Khach Hang]:::L2
    end

    subgraph Digital[Digital Tactics]
        Dig[MOC - Digital Marketing]:::L2
    end

    %% Level 3: Execution
    subgraph MixDetail[4Ps Detail]
        Prod[MOC - San Pham]:::L3
        Price[MOC - Gia]:::L3
        Place[MOC - Phan Phoi]:::L3
        Promo[MOC - Chieu Thi]:::L3
        Goods[MOC - Phan Loai Hang Hoa]:::L3
    end

    subgraph DigDetail[Digital Channels]
        SEO[MOC - SEO]:::L3
        Content[MOC - Content Marketing]:::L3
        Social[MOC - Social Media]:::L3
    end

    %% Connections
    Root --> STP
    Root --> Mix
    Root --> Brand
    Root --> Behavior
    Root --> Dig

    Mix --> Prod
    Mix --> Price
    Mix --> Place
    Mix --> Promo
    Mix --> Goods

    Dig --> SEO
    Dig --> Content
    Dig --> Social

    %% Styling
    classDef L1 fill:#EF4444,color:white,font-weight:bold
    classDef L2 fill:#3B82F6,color:white
    classDef L3 fill:#10B981,color:white
```

## File Naming Convention
All content files follow the syntax: `MOC - [Vietnamese Name].md`.
Example: `MOC - Chien Luoc STP.md`.
