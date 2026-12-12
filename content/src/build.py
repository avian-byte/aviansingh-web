#!/usr/bin/env python3
"""Builds content/essays.json and content/playbooks.json from the Python sources in this folder. Run: python3 content/src/build.py"""
import json, sys
from pathlib import Path
here = Path(__file__).parent
sys.path.insert(0, str(here))
import essays_a, essays_b, essays_c, playbooks
essays = essays_a.ESSAYS + essays_b.ESSAYS + essays_c.ESSAYS
(here.parent / 'essays.json').write_text(json.dumps(essays, indent=1, ensure_ascii=False) + '\n')
(here.parent / 'playbooks.json').write_text(json.dumps(playbooks.PLAYBOOKS, indent=1, ensure_ascii=False) + '\n')
words = lambda bl: sum(len((b.get('text') or ' '.join(b.get('items', []))).split()) for b in bl)
for e in essays: print(f"{e['pillar']:12} {words(e['body']):5}  {e['slug']}")
for p in playbooks.PLAYBOOKS: print(f"playbook     {sum(words(s['body']) for s in p['sections']):5}  {p['slug']}")
