#!/usr/bin/env python3
"""Builds content/essays.json and content/playbooks.json from the Python sources in this folder. Run: python3 content/src/build.py"""
import json, sys
from pathlib import Path
here = Path(__file__).parent
sys.path.insert(0, str(here))
import essays_a, essays_b, essays_c, playbooks
essays = essays_a.ESSAYS + essays_b.ESSAYS + essays_c.ESSAYS
import additions
for e in essays:
    steps = additions.START.get(e['slug'])
    if not steps or any(b.get('text') == 'Start this week' for b in e['body']):
        continue
    idx = max([i for i, b in enumerate(e['body']) if b['type'] == 'note'] or [len(e['body'])])
    e['body'][idx:idx] = [{'type': 'h2', 'text': 'Start this week'}, {'type': 'ol', 'items': steps}]
(here.parent / 'essays.json').write_text(json.dumps(essays, indent=1, ensure_ascii=False) + '\n')
(here.parent / 'playbooks.json').write_text(json.dumps(playbooks.PLAYBOOKS, indent=1, ensure_ascii=False) + '\n')
words = lambda bl: sum(len((b.get('text') or ' '.join(b.get('items', []))).split()) for b in bl)
for e in essays: print(f"{e['pillar']:12} {words(e['body']):5}  {e['slug']}")
for p in playbooks.PLAYBOOKS: print(f"playbook     {sum(words(s['body']) for s in p['sections']):5}  {p['slug']}")
