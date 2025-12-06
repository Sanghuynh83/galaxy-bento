---
id: "purchase-decision"
parent: "decision-process"
paths:
  - "marketing/l4"
  - "customer/l2"
type: "Asteroid"
cluster: "Customer & Brand"

# == Content Props ==
title: "4. Quyết định Mua"
subtitle: "Buy"
icon: "shopping-cart"
hexColor: "#F59E0B"
bentoSize: "Small"
summary: "Hành động mua hàng thực tế."

# == V7 Logic ==
pGroup: null
sortingContext: "CB"
bias:
  MKT: 0.8

# == Connections ==
tags:
  - "Process"
  - "Sales"
landmarks:
  - "intent"
  - "transaction"
satellites:
  - "checkout"
  - "payment-methods"
crosslinks:
  - "decision-process"
  - "conversion"
  - "sales"t"
---
Ý định mua -> Thái độ người khác/Yếu tố bất ngờ -> Quyết định.
