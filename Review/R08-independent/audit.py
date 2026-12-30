"""Codex | Independent audit of OEW 4789aeea. Python 3.10+, read-only.
Run from repo root: python3 Review/R08-independent/audit.py /path/to/OEW-R08-Ready.zip
"""
import csv
import hashlib
import io
import json
import random
import re
import sys
import zipfile
from collections import Counter
from graphlib import TopologicalSorter, CycleError
from pathlib import Path

# Codex 審查用，只讀輸入。
O = Path('Outputs/R08')
z = zipfile.ZipFile(sys.argv[1])
fail = []
def check(label, ok, detail=''):
    print('PASS' if ok else 'FAIL', label, detail)
    if not ok:
        fail.append(label)

def read(p):
    return z.read(p).decode('utf-8-sig') if isinstance(p, str) else p.read_text(encoding='utf-8-sig')

def rows(p):
    return list(csv.DictReader(io.StringIO(read(p))))

def csv8(name):
    return rows(O/(name+'.csv'))

def js(name):
    return json.loads(read(O/(name+'.json')))

def index(rr, key):
    d = {r[key]:r for r in rr}
    if len(d) != len(rr) or '' in d:
        check('unique '+key,False)
    return d

def ids(s):
    return set(s.split('|'))-{'NONE',''}

def flat(groups):
    return set().union(*groups)

def num(n):
    return {f'{i:02}' for i in range(1,n+1)}

check('input SHA256', hashlib.sha256(Path(sys.argv[1]).read_bytes()).hexdigest() ==
      'ceeae64904095e9fb264de466facf27e94e3072be574242c42a92d5c79086b64')
expected = {'R08-'+n+'.md' for n in 'Handoff Report QA-Report PhaseB-Frozen-Requirements Unresolved-Issues'.split()}
expected |= {'R08-'+n+'.csv' for n in 'Sources Course-ID-Crosswalk Legal-Verification Evidence-Audit Cross-Batch-Resolution Knowledge-Gap-Audit'.split()}
expected |= {n+'.json' for n in 'R08-Global-Prerequisite-Graph competencies courses disciplines learning-pathways modules prerequisites references'.split()}
expected |= {'course-evidence-matrix.csv','existing-course-crosswalk.csv'}
actual = {str(p.relative_to(O)) for p in O.rglob('*') if p.is_file() and p.stat().st_size}
# Pinned GitHub blob identities (not a checkout of the author's verifier).
expected_blobs = {
    'Outputs/R08/R08-Course-ID-Crosswalk.csv': '26c7023fe9f27a5380b223d09312fa509f5ea8a8',
    'Outputs/R08/R08-Cross-Batch-Resolution.csv': '0bd9ff076660da19bffc2b1c01baa1b5202d7d6f',
    'Outputs/R08/R08-Evidence-Audit.csv': '01301cbe58c2dc8d280fd75de1c21ff099f94df8',
    'Outputs/R08/R08-Global-Prerequisite-Graph.json': '4cb1252461f314ce8425638b0e4d6b3e24a11468',
    'Outputs/R08/R08-Handoff.md': '33fd496aa8a6536dd0623bd7db04eb09caf6ec0c',
    'Outputs/R08/R08-Knowledge-Gap-Audit.csv': '4dae5dcfccb5513712a42e246e93d28a4ac51f98',
    'Outputs/R08/R08-Legal-Verification.csv': 'eed1cbbf55cb81094dfe50bd6294edb04eecb494',
    'Outputs/R08/R08-PhaseB-Frozen-Requirements.md': '507d09328893ec47602f8dea4ef5c3e55e9bdccd',
    'Outputs/R08/R08-QA-Report.md': '9e5bd51d644f6ae57094764a58e63540a02062da',
    'Outputs/R08/R08-Report.md': 'd1be4b9eb38451a1447b26efef633b8ab207d704',
    'Outputs/R08/R08-Sources.csv': '8cf7280d632c9f2f58c62b8789947fa5718514d7',
    'Outputs/R08/R08-Unresolved-Issues.md': '8a4d587760b29183c7ca7bb7c940371e8626923d',
    'Outputs/R08/competencies.json': '4a7cbbc7f4eb119decbcb293ea898ac302ad29d5',
    'Outputs/R08/course-evidence-matrix.csv': '9ff77fe370b7c30794f3915493b72ac486395e8c',
    'Outputs/R08/courses.json': '99e7a36a95f474b781936208ff8aec685c9144bd',
    'Outputs/R08/disciplines.json': 'f871622eb8fc0e4e2772600c90ae689125eea2b6',
    'Outputs/R08/existing-course-crosswalk.csv': '35fb28441e2c726f5d0d31dc7bbc37f62948b7aa',
    'Outputs/R08/learning-pathways.json': '8e9ba865747349a5565cb2505277e3ae70a84b85',
    'Outputs/R08/modules.json': '1df2e6fbc4b36de724ab7c7e98fb1af61e61cd11',
    'Outputs/R08/prerequisites.json': '1302c852df664c172b5199b8061788f2ba5b1978',
    'Outputs/R08/references.json': '43804494ee3167857eb41400e182a6aa63f456c1',
    'PROGRESS.md': '99a91d45cf089d982419f667a0e1211f4dfeca09',
    'content/courses/backward-design.json': 'c65541e32bc021fc0910701f8c1c4a1216eaa2e3',
    'content/courses/teaching-present-perfect.json': '8df5cb977ef4fceb1642c9965a20e8b1b4a49b7c',
}
def blob_id(p):
    data = Path(p).read_bytes()
    return hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()

check('pinned inputs', all(blob_id(n)==v for n,v in expected_blobs.items()))
check('manifest', expected==actual and len(actual)==21, sorted(actual^expected))
rev = [n for n in z.namelist() if n.startswith('Review/R01-Reviewed/') and not n.endswith('/')]
delta = [n.split('/')[-1] for n in rev if z.read(n)!=z.read(n.replace('Review/R01-Reviewed','Outputs/R01'))]
check('R01 comparison', len(rev)==5 and len(delta)==4, sorted(delta))
disc = index(js('disciplines')['disciplines'],'id')
mods = index(js('modules')['modules'],'id')
courses = js('courses')
c = index(courses['courses'],'stable_id')
pre = index(js('prerequisites')['prerequisites'],'course_id')
dom = index(js('competencies')['domains'],'domain_id')
matrix = index(csv8('course-evidence-matrix'),'CourseID')
en = {k for k,r in disc.items() if r['in_english_track']}
zh = {k for k,r in disc.items() if r['in_mandarin_track']}
common = set('01 02 03 04 06 11 12 16 18 19 20 21'.split())
check('L2',en==num(21) and zh==common|{'C'+x for x in num(12)} and en|zh==set(disc),[len(disc),len(en&zh),len(en),len(zh)])
check('L2-L3-L4',len(mods)==54 and all(
    set(r['course_ids'])=={k for k,v in c.items() if v[parent]==i} and r['course_ids']
    for d,parent in [(disc,'discipline_id'),(mods,'module_id')] for i,r in d.items())
    and all(r['module_id'] in mods and mods[r['module_id']]['discipline_id']==r['discipline_id'] in disc for r in c.values())
    and all(set(r['module_ids'])=={k for k,v in mods.items() if v['discipline_id']==i} for i,r in disc.items()))
check('L3 links', all(set(r[f])<=mods.keys() for r in mods.values() for f in ('articulation_previous_modules','articulation_next_modules')))
old = index(rows('R08-only/Candidate-Index.csv'),'原ID')
x = index(csv8('existing-course-crosswalk'),'OriginalID')
cw = index(csv8('R08-Course-ID-Crosswalk'),'FinalStableID')
prop = {}
for n in sorted(z.namelist()):
    if re.match(r'Outputs/R0[2-7]/.*(Curriculum|L4-Courses).*csv$',n):
        pool = [r for r in rows(n) if r.get('RecordType',r.get('Level','L4'))=='L4']
        group = index(pool,'L4_ID' if 'L4_ID' in pool[0] else 'ID')
        subjects = {r.get('SubjectID',r.get('OriginalSubjectID')) for r in pool}
        print(n,len(group),sorted(subjects))
        prop.update(group)
check('proposal disciplines', {r.get('SubjectID',r.get('OriginalSubjectID')) for r in prop.values()}==disc.keys())
bycode = {r['顯示編號']:k for k,r in old.items()}
catalogs = []
for lang,fn,pattern in [('英文','OEW-Catalog',r'^\*\*((?:C)?\d{2}\.\d+) (.*?)\*\*'),
                        ('華語','OEW-Mandarin-Catalog',r'^##### ((?:C)?\d{2}\.\d+) (.*)')]:
    raw = read('R08-only/'+fn+'.md')
    matches = list(re.finditer(pattern,raw,re.M))
    found = set()
    discrepancies = []
    for j,m in enumerate(matches):
        k = bycode[m[1]]
        found.add(k)
        block = raw[m.end():matches[j+1].start() if j+1<len(matches) else None]
        for tag,field in [('必要先備','必要'),('建議先修','建議')]:
            line = next((l for l in block.splitlines() if tag in l),'')
            tokens = set(re.findall(r'(?<!\w)C?\d{2}\.\d+',line))
            if not line or {bycode.get(t,t) for t in tokens}!=ids(old[k][lang+field])-{'無'}:
                discrepancies.append((k,field,line[:60]))
    check(fn,len(matches)==len(found)==(126 if lang=='英文' else 138) and found=={i for i,r in old.items() if r['適用軌'] in (lang,'共同')} and not discrepancies,[len(matches),len(discrepancies),discrepancies[:3]])
    catalogs.append(found)
check('original IDs',len(catalogs[0]&catalogs[1])==66 and catalogs[0]|catalogs[1]==old.keys()==x.keys() and len(old)==198)
diffs = {k for k,r in old.items() if r['適用軌']=='共同' and any(r['英文'+f]!=r['華語'+f] for f in ('必要','建議'))}
notes = js('prerequisites')['preserved_r08_only_dual_track_diffs']
check('ten original differences',diffs==notes.keys() and len(diffs)==10 and all(
    notes[k]==x[k]['DualTrackPrereqDiffNote'] and all(t in notes[k] for t in flat(ids(old[k][l+f]) for l in ('英文','華語') for f in ('必要','建議') if old[k]['英文'+f]!=old[k]['華語'+f])-{'無'}) for k in diffs))
dispositions = Counter(v['PrimaryDisposition'] for v in x.values())
check('dispositions',set(dispositions)==set('KEEP REVISE MERGE SPLIT MOVE DOWNGRADE REMOVE RESEARCH'.split()) and all(
    all(r[t] for t in ['Rationale','EvidenceIDs','Confidence','CounterEvidenceOrRisk']) and r['OriginalDisplayCode']==old[k]['顯示編號'] for k,r in x.items()),dict(dispositions))
pairs = {(i,j) for i,r in x.items() for j in ids(r['TargetNewIDs'])}
back = {(i,j) for j,r in cw.items() for i in ids(r['MappedOriginal198_IDs'])}
line = {(i,j) for j,r in c.items() for i in r['lineage']['original_198_source_ids']}
check('old <-> target',pairs==back and line=={(i,j) for i,j in pairs if j in c} and {j for i,j in pairs}<=cw.keys(),[len(pairs),sorted(pairs^back)[:5]])
q = {(i,j) for j,r in cw.items() for i in ids(r['Mapped_R02_R07_ProposalIDs'])}
q2 = {(i,j) for j,r in c.items() for i in r['lineage']['batch_r02_r08_proposal_ids'] if not i.startswith('R08-')}
check('proposal <-> target',len(prop)==109 and {i for i,j in q}==prop.keys() and q==q2,[len(q),sorted({i for i,j in q}^prop.keys()),sorted(q^q2)[:6]])
add = c.keys()-{j for i,j in line}
check('ADD',len(add)==15 and add=={k for k,r in cw.items() if r['IsNewADD_Outside198']=='YES'}=={k for k,r in c.items() if r['lineage']['is_added_outside_198']})
check('118 + 5 + 3',len(c)==118 and len(cw)==126 and c.keys()==pre.keys()==matrix.keys()=={i for i,r in cw.items() if r['RecordKind']=='Active-Unified-Course'}
    and all(len(courses[field])==n and {r['original_id'] for r in courses[field]}=={k for k,r in x.items() if r['PrimaryDisposition']==kind} and not line.intersection({(r['original_id'],j) for r in courses[field] for j in c}) for field,kind,n in [('research_pending_courses','RESEARCH',5),('removed_original_courses','REMOVE',3)]))
check('draft vs proposed', all(r['development_status']==('Developed-Draft-Pilot' if k=='MOD-C01' else 'Proposed-Needs-Expert-Review') for k,r in c.items()))
check('fine null',all('fine_78_competency_codes' in r and r['fine_78_competency_codes'] is None for d in (disc,mods,dom) for r in d.values())
    and all(r['competencies_provisional'].get('fine_78_codes',False) is None and matrix[k]['FineCompetencyCode_78']=='null' for k,r in c.items()))
check('D01-15',dom.keys()=={'D'+i for i in num(15)} and all(r['status']=='provisional' for r in dom.values())
    and all(set(r[role+'_course_ids'])=={k for k,v in c.items() if d in ([v['competencies_provisional'][role]] if role=='primary' else v['competencies_provisional'][role])} for d,r in dom.items() for role in ('primary','secondary'))
    and all({r['competencies_provisional']['primary'],*r['competencies_provisional']['secondary']}<=dom.keys() for r in c.values()))
a = csv8('R08-Evidence-Audit')
src = index([r for n in sorted(z.namelist()) if re.match('Outputs/R0[1-7]/.*-Sources.csv$',n) for r in rows(n)],'SourceID')
s8 = csv8('R08-Sources')
legal = csv8('R08-Legal-Verification')
ref = js('references')
check('sources',index(a,'SourceID').keys()==src.keys() and len(src)==478 and len(index(s8,'SourceID'))==24)
check('references CSV = JSON',a==ref['r01_to_r07_audited_sources'] and s8==ref['r08_primary_sources'] and legal==ref['legal_and_official_verification'])
ev = index(a+s8,'SourceID')
for name,rr,f in [('legal',legal,'EvidenceSourceIDs'),('old',x.values(),'EvidenceIDs'),('gap',csv8('R08-Knowledge-Gap-Audit'),'EvidenceSourceIDs'),('matrix',matrix.values(),'EvidenceSourceIDs')]:
    bad = flat(ids(r[f]) for r in rr)-ev.keys()
    check('evidence IDs '+name,not bad,sorted(bad))
check('matrix',all(set(v['evidence_source_ids'])==ids(matrix[k]['EvidenceSourceIDs']) and matrix[k]['TitleZH']==v['name_zh'] and matrix[k]['SummativeArtifact']==v['summative_artifact'] and float(matrix[k]['TotalHours'])==v['hours_total']==v['hours_study']+v['hours_practice'] for k,v in c.items()))
print('EA sample', sorted(r['AuditID'] for r in random.Random(0x4789aeea).sample(a,15)))
print('Downgrades',Counter(r['AccessDepth'] for r in a if r['R08AuditAction']=='Downgrade-From-Verified-To-Partial'))

# Use track layers at course level. Shared frameworks also serve Mandarin.
G = js('R08-Global-Prerequisite-Graph')
check('global nodes',index(G['nodes'],'id').keys()==c.keys())
resolved = csv8('R08-Cross-Batch-Resolution')
active = [pre, G['tracks'], js('learning-pathways')['pathways'], list(c.values()),list(disc.values()),list(mods.values()),list(dom.values()),[r['ResolvedTargetIDs'] for r in resolved]]
hits = [v[:100] for group in active for v in re.findall(r'"[^"]*(?:\bTBD\b|待接)[^"]*"',json.dumps(group,ensure_ascii=False),re.I)]
check('TBD / pending targets',not hits,[len(hits),hits[:3]])
unknown = {i for r in resolved for i in re.findall(r'R0[2-7]-(?:L4-)?C?\d\d-(?:C)?\d\d',r['ResolvedTargetIDs']) if i not in prop}
check('resolved proposal IDs',not unknown,sorted(unknown))
check('prereq details',all(all(t.get(f) for f in ('dependent_skill','impact_if_missing','verification_method','equivalent_artifact'))
    for r in pre.values() for f0 in ('required_common','required_en_additional','required_zh_additional') for t in r[f0]))
check('RPL policy',all(type(r['rpl_exemption']['eligible'])==bool and r['rpl_exemption']['policy'] for r in pre.values()))
check('all prerequisite refs exist',all(set(v)<=c.keys() for r in pre.values() for k,v in r.items() if k.endswith('_ids')))
nodes = {'en':{k for k,v in c.items() if v['track_layer']!='華語獨立'},
         'zh':{k for k,v in c.items() if v['track_layer']!='英語獨立'}}
req, rec = {}, {}
for lang,ns in nodes.items():
    req[lang] = {(t['prereq_id'],k) for k in ns for t in pre[k]['required_common']+pre[k]['required_'+lang+'_additional']}
    rec[lang] = {(i,k) for k in ns for i in pre[k]['recommended_'+lang+'_ids']}
    check(lang+' derived edges',req[lang]=={(i,k) for k in ns for i in pre[k]['required_'+lang+'_full_ids']})
    outside = sorted((k,i) for k in ns for i in pre[k]['next_recommended_'+lang+'_ids'] if i not in ns)
    check(lang+' next within track',not outside,[len(outside),outside[:4]])
nodes['all'] = set(c)
req['all'] = req['en']|req['zh']
rec['all'] = rec['en']|rec['zh']

def acyclic(ns,edges):
    try:
        order = list(TopologicalSorter({v:{i for i,j in edges if j==v} for v in ns}).static_order())
        return set(order)==ns
    except CycleError as exc:
        print('cycle',exc.args[1])
        return False

for lang,key in [('en','english_track'),('zh','mandarin_track'),('all','global_union')]:
    g = G['tracks'][key]
    ns,hard,soft = nodes[lang],req[lang],rec[lang]
    print(lang,len(ns),len(hard),len(soft))
    check(lang+' graph equality',set(g['node_ids'])==ns and len(g['node_ids'])==len(ns) and all(
        len(g[f])==len(edges) and {(t['from'],t['to']) for t in g[f]}==edges for f,edges in [('required_edges',hard),('recommended_edges',soft)]))
    endpoints = flat(set(pair) for pair in hard|soft)
    check(lang+' IDs + no isolates',endpoints==ns,sorted(endpoints^ns))
    order = g['topological_order_required']
    check(lang+' hard DAG',acyclic(ns,hard) and len(order)==len(ns) and set(order)==ns and all(order.index(i)<order.index(j) for i,j in hard))
    check(lang+' full DAG',acyclic(ns,hard|soft))
paths = index(js('learning-pathways')['pathways'],'pathway_id')
check('path IDs',paths.keys()=={'PW-'+i for i in num(15)})
def parents(lang,k):
    return {i for i,j in req[lang] if j==k}

def closure(lang,need,paid):
    todo = set(need)-paid
    seen = set()
    while todo:
        k = todo.pop()
        seen.add(k)
        todo.update(parents(lang,k)-paid-seen)
    return seen

def hours(keys,kind='total'):
    return sum(c[i]['hours_'+kind] for i in set(keys))

for k,r in paths.items():
    seq = [v['course_id'] for v in r['required_sequence']]
    opts = [v['course_id'] for v in r['elective_options']]
    entry = set(r['entry_rpl_prerequisites'])
    both = set(seq+opts)
    h = r['hours_summary']
    check(k+' hours',both|entry<=c.keys() and not entry&both and (len(set(seq)),hours(seq,'study'),hours(seq,'practice'),hours(seq),len(set(opts)),hours(both),len(seq+opts)-len(both))==
        tuple(h[f] for f in 'required_course_count required_study_hours required_practice_hours required_deduplicated_total_hours elective_course_count required_plus_all_electives_deduplicated_hours duplicates_removed'.split())
        and all(v['hours_total']==hours([v['course_id']]) for v in r['required_sequence']+r['elective_options']),[hours(seq),hours(both)])
    denied = [i for i in sorted(entry) if not pre[i]['rpl_exemption']['eligible']]
    if entry:
        check(k+' entry eligible',not denied,denied)
    scope = r['track_scope'].lower()
    for lang in ([scope] if scope in ('en','zh') else ['en','zh']):
        ns = nodes[lang]
        past = set(entry)
        issues = []
        for j in seq:
            if j not in ns:
                issues.append((j,'off-track'))
            elif parents(lang,j)-past:
                issues.append((j,sorted(parents(lang,j)-past)))
            past.add(j)
        missing = closure(lang,seq,entry)-set(seq)
        check(k+' '+lang+' required',not issues and not missing,[issues,sorted(missing),hours(missing)])
        options = set(opts)&ns
        extra = closure(lang,options,past)-options
        indiv = {i:sorted(parents(lang,i)-past) for i in sorted(options) if parents(lang,i)-past}
        check(k+' '+lang+' elective pool',not extra,sorted(extra))
        if indiv:
            print('option dependencies',k,lang,indiv)
case = c['MOD-C01']
meta = case['existing_developed_draft_metadata']['preserved_case_data']
bd,pp = [read(Path('content/courses')/(n+'.json')) for n in ['backward-design','teaching-present-perfect']]
nums = ['24/28','32%','9/28']
check('MOD-C01 values',case['display_code']=='11.2' and all(v in bd and v in pp and v in meta.values() and v in case['acceptance_criteria'] for v in nums))
real = {u['unitId'].upper():u['hours'] for u in json.loads(bd)['syllabus']['modules']}
declared = {u['unit_id']:u['hours'] for u in case['l5_units']}
check('MOD-C01 syllabus',real==declared,[real,declared])

# Compare claims with the cited source records. Lost links signal review,
# while a replacement source may still substantiate the same proposition.
for data,field in [(list(x.values()),'OriginalID'),(list(c.values()),'stable_id')]:
    print('additional sample', [r[field] for r in random.Random(0x4789aeea).sample(data,5)])
law5 = index(rows('Outputs/R05/R05-Legal-Matrix-TW.csv'),'TopicID')
drift = [(r['VerifyID'],law5[r['R05_TopicID']]['SourceID']) for r in legal if r['R05_TopicID'] in law5
         and law5[r['R05_TopicID']]['SourceID'] not in ids(r['EvidenceSourceIDs'])]
check('statutory source continuity',not drift,drift)
for i,j in sorted(q):
    if i.startswith('R05-') and not ids(prop[i]['SourceIDs'])&set(c[j]['evidence_source_ids']):
        print('R05 no retained source (review)',i,j)
down = {}
for k,r in x.items():
    if r['PrimaryDisposition']=='DOWNGRADE':
        j = r['TargetNewIDs']
        unit = re.search('L5-(U[0-9]+)',r['DispositionDetails_MergeSplitDowngradeRemove'])
        if not unit or j+'-'+unit[1] not in {u['unit_id'] for u in c[j]['l5_units']}:
            down[k]=r['DispositionDetails_MergeSplitDowngradeRemove']
check('DOWNGRADE units',not down,down)
tiers = Counter((v['supervision_and_transfer']['supervision_tier'],v['supervision_and_transfer']['claims_classroom_transfer']) for v in c.values())
print('transfer',tiers,'IGTP',sum(r['igtp_framework_optional']['used'] for r in c.values()))
check('Tier 1',tiers['Tier-1-Knowledge-Only',False]==7 and not tiers['Tier-1-Knowledge-Only',True])
check('Tier 2 distinct from real classroom transfer',not tiers['Tier-2-Simulated-Workshop',True])
r02 = [r['CourseID'] for r in rows('Outputs/R02/R02-Prerequisites-Articulation.csv')
       if re.search('待接|TBD',r['DownstreamRecommendations']) and not any(r['CourseID'] in row['SourceCourseID'] for row in resolved)]
check('trace R02 downstream decisions',not r02,r02)
lookup = dict(q)
lookup['COURSE-11-BD']='MOD-C01'
for r in resolved:
    if r['Category']!='跨批先備解析':
        continue
    label = r['ResolutionID']
    head = r['SourceCourseID'].split()[0]
    if head not in lookup:
        print('manual mapping',label,head)
        continue
    j = lookup[head]
    for token in r['ResolvedTargetIDs'].split('|'):
        i = lookup.get(token.split('(')[0])
        if not i:
            continue
        if '(required)' in token or r['EdgeType']=='required':
            check(label+' hard dependency',i in closure('all',[j],set()),[j,i])
        if '(coreq)' in token or r['EdgeType']=='corequisite':
            check(label+' co-requisite',i in pre[j]['corequisite_ids'] or j in pre[i]['corequisite_ids'],[j,i])
for k in sorted(diffs):
    j = x[k]['TargetNewIDs']
    print(k,j,'EN/ZH required+recommended',*[sorted(parents(l,j)|set(pre[j]['recommended_'+l+'_ids'])) for l in ('en','zh')])
report = read(O/'R08-Report.md')
waves = []
for line_text in report.splitlines():
    if not line_text.startswith('- **Wave '):
        continue
    wave = set()
    for group in re.findall(r'`(?:OEW-)?(C?\d\d-\d\d(?:/\d\d)*)`',line_text):
        d,parts = group.split('-')
        wave.update('OEW-'+d+'-'+n for n in parts.split('/'))
    waves.append(wave)
check('wave totals',list(map(len,waves))==[14,36,41,26] and flat(waves)==c.keys()-{'MOD-C01'},[list(map(len,waves)),sorted(c.keys()-flat(waves)-{'MOD-C01'})])
for j in (1,2,3,4,5,6,8,14):
    avail = flat(waves[:1 if j==1 else 2])|{'MOD-C01'}
    key = f'PW-{j:02}'
    gap = {v['course_id'] for v in paths[key]['required_sequence']}-avail
    check(key+' available at promised wave',not gap,sorted(gap))
print('failed checks',len(fail),fail)
sys.exit(bool(fail))
