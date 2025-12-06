---
id: "involuntary-churn"
parent: "churn-rate"
paths:
  - "marketing/l6" 
type: "Element"
cluster: "Expansion"

# == Content Props ==
title: "Involuntary Churn"
subtitle: "Concept"
icon: "circle"
hexColor: "#94A3B8"
bentoSize: "Small"
summary: "Chi tiết về Involuntary Churn trong hệ thống Marketing."

# == V7 Logic ==
pGroup: null
sortingContext: "EXPANSION"
bias:
  EXPANSION: 0.5

# == Connections ==
tags:
  - "Expansion"
  - "Detail"
landmarks:
  - "payment-failure"
  - "policy-violation"
satellites:
  - "dunning-management"
  - "account-updates"
crosslinks:
  - "churn-rate"
  - "operations"
  - "billing"
---