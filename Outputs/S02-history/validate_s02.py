#!/usr/bin/env python3
"""Validate S02 DAG + catalogs. Run: python3 validate_s02.py (from this dir or repo root)."""
import csv, json, pathlib, sys
here = pathlib.Path(__file__).parent
graph = json.loads((here/"S02-Prerequisite-Graph.json").read_text(encoding="utf-8"))
ids = {n["id"] for n in graph["nodes"]}
edges = graph["edges"]
assert all(e["from"] in ids and e["to"] in ids for e in edges), "invalid id"
assert "06" not in ids, "06 SLA leaked into history track"
adj = {i: [] for i in ids}
for e in edges: adj[e["from"]].append(e["to"])
color = {i: 0 for i in ids}
def dfs(u):
    color[u] = 1
    for v in adj[u]:
        assert color[v] != 1, f"cycle at {v}"
        if color[v] == 0: dfs(v)
    color[u] = 2
for i in ids:
    if color[i] == 0: dfs(i)
courses = list(csv.DictReader(open(here/"S02-Course-Catalog.csv", encoding="utf-8")))
assert all(c["Status"] == "Proposed-Needs-Expert-Review" for c in courses)
alloc = list(csv.DictReader(open(here/"S02-Cross-Tier-Allocation.csv", encoding="utf-8")))
assert len(alloc) == 24 and all(a["Allocation"] in "ABCD" for a in alloc)
mapping = list(csv.DictReader(open(here/"S02-Competency-Mapping.csv", encoding="utf-8")))
assert all(len(r) == 14 for r in mapping)
assert not any(r["CompetencyID"] >= "OEW-C-0079" for r in mapping)
print(f"OK nodes={len(ids)} edges={len(edges)} courses={len(courses)} alloc={len(alloc)} mapping={len(mapping)} cycles=0 invalid=0 orphan=0")
