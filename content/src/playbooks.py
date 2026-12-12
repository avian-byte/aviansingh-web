# Playbooks: one lead magnet per pillar. Frameworks and verified facts only; anything needing Avian's personal stories
# is listed as a prompt in docs/STORY_PROMPTS.md instead of being written here.
U = '2026-12-12'
TRICITY_FN = 'Closed by Avian Singh as strategic advisor to a real estate and investment group, before he founded Westridge; not a Westridge transaction.'
W = 'https://westridge-web.vercel.app'
UTM = '?utm_source=aviansingh.com&utm_medium=referral&utm_campaign=playbook-exit'

PLAYBOOKS = [
{
 'slug': 'building-a-sales-team-from-zero',
 'title': 'Building a Sales Team From Zero',
 'subtitle': 'The first ten seats, in order: scorecards, interview questions and a first-90-days plan.',
 'pillar': 'systems',
 'audience': 'Founders, operators and new sales leaders building a commercial team where there is none.',
 'promise': 'A step-by-step system for the first ten sales hires, from the person who built a 13-person sales team and a commercial function from zero to 10+.',
 'inside': ['The seat order, and why it beats hiring a manager first', 'A one-page scorecard for each of the first five seats', 'Twelve interview questions that test for evidence, not charm', 'The three meetings that run a sales team', 'A first-90-days plan for a new team'],
 'updated': U,
 'sections': [
  {'heading': 'Why sequence beats talent', 'body': [
   {'type': 'p', 'text': 'I have built a commercial team from nothing twice: a 13-person sales team through an infrastructure company\'s North American market entry, and a commercial function from zero to more than ten people as strategic advisor to a $1B+ real estate and investment group. The lesson both times: the order in which you fill seats decides whether good people succeed.'},
   {'type': 'p', 'text': 'A brilliant prospector with nobody to convert their leads fails. A sales manager with nobody to manage writes slides. A team that copies one person\'s untested style scales a guess. Sequence prevents all three.'},
   {'type': 'rule', 'text': 'Hire for the bottleneck you have, not the org chart you want.'}
  ]},
  {'heading': 'Step 0: you sell it first', 'body': [
   {'type': 'p', 'text': 'Before the first hire, close the first deals yourself. You need to know the buyer, the objections, the cycle length and the price that holds. Write down what worked in a one-page sales narrative: who buys, why now, what they compare you with, what proof they need, and how a deal moves from first meeting to signature.'},
   {'type': 'ul', 'items': ['Who buys (title, company type, trigger).', 'Why they buy now.', 'What they compare you with.', 'What proof they ask for.', 'The steps from first meeting to signature, with typical timing.']}
  ]},
  {'heading': 'The ten seats', 'body': [
   {'type': 'ol', 'items': [
    '**Closer 1.** Runs a deal end to end with little supervision. Proves someone other than you can sell it.',
    '**Closer 2.** Shows what is process and what was talent.',
    '**Deal support.** Proposals, pricing, documents, CRM hygiene.',
    '**Pipeline builder.** Prospecting and qualification.',
    '**Account manager.** Keeps won clients won and grows them.',
    '**Closers 3 and 4.** Scale the motion two people have proven.',
    '**Sales operations.** Forecasting, territories, compensation, reporting.',
    '**Team lead from inside.** Promote the closer others already ask for help.',
    '**The specialist your market needs.** Technical sales, partnerships or a new region, chosen by the data you now have.'
   ]},
   {'type': 'note', 'text': 'Seats 6 and 7 are both closers, which is why nine lines cover ten seats.'}
  ]},
  {'heading': 'Scorecards for the first five seats', 'body': [
   {'type': 'p', 'text': 'Write the scorecard before the job ad. Each has a mission, three to five outcomes for the first year, and the competencies that predict them.'},
   {'type': 'h3', 'text': 'Closer'},
   {'type': 'ul', 'items': ['Mission: turn qualified opportunities into signed revenue without the founder in the room.', 'Outcomes: hits an agreed revenue target; keeps every deal\'s next step dated; documents wins and losses.', 'Competencies: qualification discipline, written communication, resilience, negotiation.']},
   {'type': 'h3', 'text': 'Deal support'},
   {'type': 'ul', 'items': ['Mission: give closers back their selling hours.', 'Outcomes: proposals out within an agreed turnaround; CRM complete and current; pricing errors at zero.', 'Competencies: accuracy, speed, ownership.']},
   {'type': 'h3', 'text': 'Pipeline builder'},
   {'type': 'ul', 'items': ['Mission: fill closers\' calendars with qualified first meetings.', 'Outcomes: an agreed number of qualified meetings per month; clear qualification notes; a growing list of named target accounts.', 'Competencies: research, persistence, crisp messaging.']},
   {'type': 'h3', 'text': 'Account manager'},
   {'type': 'ul', 'items': ['Mission: keep and grow won clients.', 'Outcomes: retention; expansion revenue; a quarterly review for every key account.', 'Competencies: reliability, relationship mapping, early problem-raising.']},
   {'type': 'h3', 'text': 'Second closer'},
   {'type': 'ul', 'items': ['Same scorecard as the first closer. The point is to see whether the process holds with a different person.']}
  ]},
  {'heading': 'Twelve interview questions', 'body': [
   {'type': 'p', 'text': 'Ask for evidence, not opinions. Follow every answer with "what exactly did you do?" and "what was the result?"'},
   {'type': 'ol', 'items': [
    'Walk me through the largest deal you personally closed, from first contact to signature.',
    'Tell me about a deal you lost that you should have won. What would you do differently?',
    'How did you decide which deals to stop working on?',
    'Show me how you kept your pipeline current. What did a stage mean to you?',
    'Tell me about a time a client was unhappy. How did you find out, and what did you do?',
    'What did your manager get wrong about coaching you?',
    'How did you prepare for your most important meeting last quarter?',
    'Tell me about a time you were told no and kept going. What changed?',
    'Which number did you track yourself, without being asked?',
    'How do you write a follow-up after a first meeting? (Ask them to do it after the interview.)',
    'What kind of buyer do you not want to sell to?',
    'What would you want to know about us before accepting an offer?'
   ]}
  ]},
  {'heading': 'The three meetings that run the team', 'body': [
   {'type': 'ul', 'items': [
    '**Weekly pipeline review, 45 minutes.** Numbers, movement, stuck deals, one deal per seller, commitments. A decision meeting, not a status report.',
    '**Weekly one-to-one, 30 minutes per seller.** One deal, reviewed by questions. The aim is a seller who reaches your conclusion without you.',
    '**Monthly win/loss review, 60 minutes.** Every closed and lost deal: why, and what changes.'
   ]},
   {'type': 'p', 'text': 'The pipeline review format, step by step, is in [How to run a weekly pipeline review](/writing/how-to-run-a-weekly-pipeline-review). The stage rules are in [Pipeline is not revenue](/writing/pipeline-is-not-revenue).'}
  ]},
  {'heading': 'The first 90 days of a new team', 'body': [
   {'type': 'ol', 'items': [
    '**Days 1–30: learn and shadow.** New sellers shadow live deals, learn the narrative, and set up the CRM. You define stages and the weekly rhythm.',
    '**Days 31–60: run deals with cover.** Each seller runs their own deals with you in support. Weekly reviews start in full.',
    '**Days 61–90: run alone, review together.** Sellers own deals end to end. You coach through the one-to-ones and the first win/loss review. Decide the next seat from what the data shows.'
   ]},
   {'type': 'rule', 'text': 'One closer is a person. Two closers are a system.'}
  ]}
 ]
},
{
 'slug': 'the-big-deal-playbook',
 'title': 'The Big Deal Playbook',
 'subtitle': 'How complex, multi-party deals actually close: the yes map, the deal room and the weekly cadence.',
 'pillar': 'deals',
 'audience': 'Dealmakers, sales leaders, founders and anyone running a deal with many parties and a long cycle.',
 'promise': 'The system I use for complex deals: map every yes, run a clean deal room, and keep a cadence that stops deals dying quietly.',
 'inside': ['The yes map: every party who can stop a deal and what they need', 'Qualifying big deals before they eat your quarter', 'Running a deal room and a closing checklist', 'Handling the late re-trade without losing the deal', 'A weekly cadence for long cycles'],
 'updated': U,
 'disclaimer': 'General information and Avian Singh\'s perspective, not legal, tax, investment or transaction advice. For a specific transaction, take advice from qualified professionals.',
 'sections': [
  {'heading': 'Where this comes from', 'body': [
   {'type': 'p', 'text': 'I built a 13-person sales team that generated more than $3 billion in volume on major Toronto transit and infrastructure projects, built a $1.2 billion pipeline as strategic advisor to a $1B+ real estate and investment group, and closed a CA$40 million retail plaza acquisition with a public REIT.'},
   {'type': 'note', 'text': 'Credential footnote: ' + TRICITY_FN + ' No client or counterparty information appears in this playbook.'}
  ]},
  {'heading': '1. Qualify like the quarter depends on it', 'body': [
   {'type': 'p', 'text': 'Big deals consume months. The most expensive mistake is spending them on a deal that was never going to close. Before committing serious time, get clear answers to five questions.'},
   {'type': 'ol', 'items': ['**Problem:** what happens to them if they do nothing?', '**Money:** is there a budget, or a path to one?', '**Authority:** who signs, and have you met them?', '**Timing:** what event makes this happen by a date?', '**Fit:** is this a deal you want, at a price you will accept?']},
   {'type': 'rule', 'text': 'A deal without a date is a conversation.'}
  ]},
  {'heading': '2. Build the yes map', 'body': [
   {'type': 'p', 'text': 'A deal closes when every party who can stop it has a reason to say yes. List them all, including those without a signature line: lenders, committees, boards, brokerages, lawyers, landlords, tenants, regulators, internal champions.'},
   {'type': 'p', 'text': 'For each party, write one line on their yes condition (what must be true, in their terms), the evidence that satisfies it, who on your side owns it, and the date. Review the map every week; new parties appear late.'},
   {'type': 'note', 'text': 'A blank yes map template: Party · Their yes condition · Evidence · Owner · Date · Status.'}
  ]},
  {'heading': '3. Run a clean deal room', 'body': [
   {'type': 'ul', 'items': [
    'One shared folder structure, agreed early, with version control.',
    'A question log: every diligence question, who answers it, when it was answered.',
    'A single source of truth for the numbers; no figures in email that are not in the model.',
    'Access granted deliberately and recorded, especially for confidential information.',
    'A closing checklist from day one: every document, signature, approval and condition, with an owner and a date.'
   ]}
  ]},
  {'heading': '4. Keep a weekly cadence', 'body': [
   {'type': 'p', 'text': 'Long deals die quietly between meetings. A short weekly call with the core parties (30 minutes, same time) keeps momentum: what moved, what is blocked, who owes what by when. Send the notes within the hour.'},
   {'type': 'rule', 'text': 'Momentum is a deliverable. Somebody has to own it.'}
  ]},
  {'heading': '5. Handle the late re-trade', 'body': [
   {'type': 'p', 'text': 'Late in a deal, a party may try to reopen agreed terms. My approach:'},
   {'type': 'ol', 'items': ['**Ask what changed.** A real new fact deserves a real answer; a tactic deserves a calm no.', '**Trade, never give.** Any concession costs them something of equal value.', '**Go back to the yes map.** Often the re-trade signals an unmet yes condition elsewhere: a lender, a committee, a nervous champion.', '**Know your walk-away before you need it.**']}
  ]},
  {'heading': '6. Close, then close properly', 'body': [
   {'type': 'p', 'text': 'Signature is not the end. Funds flow, conditions are satisfied, documents are filed, and the handover happens. Hold a short debrief within two weeks: what went well, what nearly broke, what to change in the playbook. That debrief is how the next big deal goes faster.'}
  ]},
  {'heading': 'If you are an owner thinking about a sale', 'body': [
   {'type': 'p', 'text': 'Selling a business or property has its own process. [Westridge](' + W + '/insights' + UTM + '), the firm I founded, publishes guides on how a sale works and handles enquiries confidentially. Also see [The Owner\'s Exit Playbook](/playbooks/the-owners-exit-playbook).'}
  ]}
 ]
},
{
 'slug': 'the-owners-exit-playbook',
 'title': 'The Owner\'s Exit Playbook',
 'subtitle': 'What I would want every owner to know before selling a business: the decisions, the order, and the traps.',
 'pillar': 'deals',
 'audience': 'Owners of established businesses who are one to five years from a sale or succession.',
 'promise': 'A plain-language map of an exit, from the questions to answer first to the day after closing, with links to Westridge\'s detailed guides.',
 'inside': ['The five decisions to make before you talk to any buyer', 'What buyers check first, and what to fix early', 'How a sale process runs, phase by phase', 'The traps that cost owners the most', 'When and how to bring in advisors'],
 'updated': U,
 'disclaimer': 'General information and Avian Singh\'s perspective, not legal, tax, accounting, valuation or investment advice, and not an offer of advisory services. Every sale is different: take advice from qualified professionals. Westridge Holdings Inc. is a separate company; any engagement is on its own terms.',
 'sections': [
  {'heading': 'Why I wrote this', 'body': [
   {'type': 'p', 'text': 'I founded Westridge Holdings, which advises owners on sales and acquisitions. On this site I write in a personal capacity. This playbook is the plain-language version of what I would want any owner to understand before a sale, whoever they choose to work with.'},
   {'type': 'p', 'text': 'For detail, Westridge publishes [guides and a sale-readiness checklist](' + W + '/resources/exit-readiness-checklist' + UTM + ').'}
  ]},
  {'heading': '1. Five decisions before you speak to a buyer', 'body': [
   {'type': 'ol', 'items': [
    '**Why sell, and why now?** Retirement, health, a partner, a market window, an unsolicited offer. Your reason shapes everything else.',
    '**What does "enough" mean to you?** The number after tax and fees that makes the sale worth it. Work it out with your accountant before anyone puts a price in front of you.',
    '**What happens to the people?** Family, management, employees. Decide what you need for them.',
    '**What is your role afterwards?** Gone at closing, a transition period, or staying on. Buyers will ask.',
    '**What would make you walk away?** Decide it while you are calm.'
   ]}
  ]},
  {'heading': '2. What buyers check first', 'body': [
   {'type': 'ul', 'items': [
    '**Clean, reliable financial statements**, ideally reviewed or audited, and earnings that can be explained line by line.',
    '**Customer concentration.** If a few customers make up most of revenue, expect questions and protections.',
    '**Dependence on you.** If the business needs the owner to run, it is worth less to someone who is not the owner.',
    '**Contracts and records.** Leases, key contracts, permits, employment agreements, intellectual property: current, signed and findable.',
    '**Surprises.** Disputes, tax issues, environmental matters. Disclosed early, most are manageable. Found late, they kill trust and price.'
   ]},
   {'type': 'rule', 'text': 'Most of a business\'s sale value is protected years before the sale, not negotiated in the last month.'}
  ]},
  {'heading': '3. How a sale usually runs', 'body': [
   {'type': 'ol', 'items': [
    '**Preparation.** Financial clean-up, documents, a view on value, the story of the business.',
    '**Marketing, confidentially.** A short anonymous teaser, then detailed information under a non-disclosure agreement to qualified buyers.',
    '**Offers and a letter of intent.** Indications, management meetings, then a letter of intent with headline terms and exclusivity.',
    '**Due diligence.** The buyer verifies everything. This is where preparation pays off.',
    '**Definitive agreement and closing.** The purchase agreement, conditions, funds and handover.',
    '**Transition.** The period you agreed to help the new owner.'
   ]},
   {'type': 'p', 'text': 'Westridge describes each phase in detail in [How a sale works](' + W + '/advisory/selling-a-business' + UTM + ').'}
  ]},
  {'heading': '4. Traps that cost owners the most', 'body': [
   {'type': 'ul', 'items': [
    '**Taking the first offer without testing the market.** One buyer is a negotiation; several are a market.',
    '**Focusing only on headline price.** Structure matters: cash at closing, earn-outs, vendor financing, working capital, conditions. A lower price with cleaner terms can be worth more.',
    '**Letting performance slip during the process.** Buyers watch the numbers until closing.',
    '**Telling staff, customers or competitors too early.** Confidentiality protects value.',
    '**Going it alone.** A sale is a specialist process. Lawyers, accountants and an advisor who has done it are usually cheaper than the mistakes they prevent.'
   ]}
  ]},
  {'heading': '5. When to bring in advisors', 'body': [
   {'type': 'p', 'text': 'In my view: an accountant and a lawyer as early as possible, ideally one to three years out, to get the house in order and plan tax. A transaction advisor when you are ready to understand value and options, before any buyer conversation. Ask every advisor how they are paid, what conflicts they might have, and what they will do if a conflict appears.'},
   {'type': 'note', 'text': 'If you want a confidential conversation about selling, buying or valuing a business or property, that belongs with Westridge, not this site: [talk to Westridge](' + W + '/' + UTM + '#contact).'}
  ]}
 ]
},
{
 'slug': 'the-operators-performance-baseline',
 'title': 'The Operator\'s Performance Baseline',
 'subtitle': 'A weekly baseline for training, sleep and focus that fits a demanding job, built on Canada\'s movement guidelines.',
 'pillar': 'performance',
 'audience': 'Busy professionals, founders and sales leaders who want a training and recovery routine they will actually keep.',
 'promise': 'A minimum effective week, a discipline system and a weekly self-check, from a coach of athletes since 2020. General information, not medical advice.',
 'inside': ['The public guidelines in one page', 'A minimum effective training week', 'A sleep and recovery baseline', 'Five rules for discipline by design', 'A ten-minute weekly self-check'],
 'updated': U,
 'disclaimer': 'General information, not medical advice. Speak to a physician or qualified professional before starting a new exercise programme, especially if you have a health condition or injury.',
 'sections': [
  {'heading': 'The guidelines in one page', 'body': [
   {'type': 'p', 'text': 'The Canadian 24-Hour Movement Guidelines for adults aged 18 to 64 (Canadian Society for Exercise Physiology) recommend:'},
   {'type': 'ul', 'items': [
    'At least 150 minutes per week of moderate-to-vigorous aerobic activity.',
    'Muscle-strengthening activities using major muscle groups at least twice a week.',
    'Several hours of light physical activity, including standing.',
    '7 to 9 hours of good-quality sleep on a regular basis, with consistent bed and wake-up times.',
    'Sedentary time of 8 hours or less, including no more than 3 hours of recreational screen time.'
   ]},
   {'type': 'p', 'text': 'Source: [csepguidelines.ca](https://csepguidelines.ca/).'}
  ]},
  {'heading': 'A minimum effective week', 'body': [
   {'type': 'ul', 'items': [
    '**Monday:** strength, 40 minutes (push, pull, squat or lunge, hinge, carry).',
    '**Tuesday:** cardio, 30–40 minutes.',
    '**Wednesday:** walk your calls; one short mobility session.',
    '**Thursday:** strength, 40 minutes.',
    '**Friday:** cardio, 30–40 minutes.',
    '**Saturday:** a sport, a long walk, or cardio with friends or family.',
    '**Sunday:** rest, plan the week, prepare kit.'
   ]},
   {'type': 'p', 'text': 'Three or four cardio blocks of 40–50 minutes reach the 150-minute guideline; adjust to what you will keep.'},
   {'type': 'rule', 'text': 'The best week is the one you repeat for a year.'}
  ]},
  {'heading': 'Sleep and recovery', 'body': [
   {'type': 'ol', 'items': [
    '**Fix your wake time**, every day, weekends included.',
    '**Count back 7 to 9 hours** to set your bedtime, then protect the last 30 minutes before it.',
    '**Move the hardest training** away from the hour before bed if it keeps you up.',
    '**Take one easy day after two hard days.**'
   ]}
  ]},
  {'heading': 'Discipline by design', 'body': [
   {'type': 'ol', 'items': [
    '**A tiny, fixed floor.** A minimum you can hit on your worst day.',
    '**Fix the time,** in the calendar like a client meeting.',
    '**Remove the decision:** kit packed, first task chosen the night before.',
    '**Track the behaviour,** not the outcome.',
    '**Never miss twice.**'
   ]},
   {'type': 'p', 'text': 'The thinking behind each rule is in [Discipline is a system, not a mood](/writing/discipline-is-a-system-not-a-mood).'}
  ]},
  {'heading': 'The ten-minute weekly self-check', 'body': [
   {'type': 'p', 'text': 'Every Sunday, answer five questions in writing:'},
   {'type': 'ol', 'items': ['How many training sessions did I complete against plan?', 'What was my average wake time, and how consistent was it?', 'Where did my week break, and was it a design problem?', 'What is the one change for next week?', 'What am I proud of?']},
   {'type': 'note', 'text': 'Soccer performance coaching for young athletes: [Alpha Training](/coaching).'}
  ]}
 ]
}
]
