"""Regenerate the offline domain snapshot in flclash-mac.js using only config-mac.ini."""
import json
from pathlib import Path
import re
import sys

def snapshot(ini):
    domains = []
    seen = set()
    seen_suffix = set()
    groups = {s.split('=', 1)[1].split(chr(96), 1)[0] for s in ini.splitlines()
              if s.startswith('custom_proxy_group=')} | {'DIRECT'}
    assert len(groups) == 16, 'Unexpected group list'
    for line in ini.splitlines():
        if not line.startswith('ruleset='):
            continue
        target, rule = line[8:].split(',', 1)
        assert target in groups and rule.startswith('[]'), line
        if rule in ('[]FINAL', '[]GEOIP,CN'):
            continue
        kind, name = rule[2:].split(',')
        assert kind in ('DOMAIN', 'DOMAIN-SUFFIX') and re.fullmatch('[a-z0-9.-]+', name), line
        assert name not in seen, 'Duplicate or conflicting host: ' + name
        assert not any('.'.join(name.split('.')[i:]) in seen_suffix for i in range(1, len(name.split('.')))), 'Shadowed rule: ' + line
        if kind == 'DOMAIN-SUFFIX':
            seen_suffix.add(name)
        seen.add(name)
        domains.append(kind + ',' + name + ',' + target)
    assert len(domains) > 220
    return '  const backup = [\n' + ',\n'.join('    '+json.dumps(r, ensure_ascii=False) for r in domains) + '\n  ];'

if __name__ == '__main__':
    root = Path(__file__).resolve().parent
    ini = (root/'config-mac.ini').read_text(encoding='utf-8')
    path = root/'flclash-mac.js'
    js = path.read_text(encoding='utf-8')
    a, b = '  // BEGIN INLINE SNAPSHOT\n', '  // END INLINE SNAPSHOT'
    assert js.count(a) == js.count(b) == 1
    result = js.split(a)[0] + a + snapshot(ini) + '\n' + b + js.split(b)[1]
    if '--check' in sys.argv:
        if result != js:
            sys.exit('Run python3 sync-mac.py to refresh the snapshot')
    elif result != js:
        path.write_text(result, encoding='utf-8')
    print('Mac rules OK')
