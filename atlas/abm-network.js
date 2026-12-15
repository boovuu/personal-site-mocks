// November 14: a proposed extension, with synthetic examples and cited external experiments.
const abmEntries = {
  "vertical": {
    "label": "Industry",
    "page": "Maintenance schedules for heating and cooling contractors",
    "visit": "Opened the contractor page, then the example covering several sites.",
    "inference": "They may be juggling different access hours at each site.",
    "offer": "A checklist for managing several sites",
    "reason": "Before you move a job to another van, check what the new technician will need at each stop.",
    "content": [
      "Which sites and units are due for service this week?",
      "Who can change the schedule at each site?",
      "When can the technician get in, and who has the key?",
      "If the job moves to another van, do the access notes go with it?",
      "Can the technician see those notes offline?",
      "Who checks that the customer received the service record?"
    ]
  },
  "pain": {
    "label": "Problem",
    "page": "Why did we send the van back?",
    "visit": "Opened the article on repeat trips, then came back to the section on missing job details.",
    "inference": "They may be trying to find out which return trips they could have avoided.",
    "offer": "A worksheet for ten repeat trips",
    "reason": "Take ten jobs that needed a second trip. Which ones could you have finished if the right information had reached the van?",
    "content": [
      "Pick ten recent jobs that needed an unplanned return.",
      "Write down why the technician went back each time.",
      "Mark any missing access details, parts, photos or equipment history.",
      "Who had that information? When did the technician get it?",
      "Pick the most common avoidable cause and change one thing.",
      "Review the next ten unplanned returns. How often did that same cause come up?"
    ]
  },
  "solution": {
    "label": "Solution",
    "page": "Connecting dispatch, job records and invoicing",
    "visit": "Opened the integration guide, then the notes on moving existing records.",
    "inference": "They may want to keep a system they already use. I’d ask which one.",
    "offer": "A checklist for connecting two systems",
    "reason": "Follow one job from booking to invoice. Mark every place someone has to type the same detail twice.",
    "content": [
      "Which system holds the original customer, job, parts and invoice records?",
      "Which fields need to travel in each direction?",
      "If two people change the same appointment, which time wins?",
      "Who notices a failed update, and how soon?",
      "Move a small sample of jobs and compare each field with the original.",
      "Agree what has to match and how to undo the move before using live records."
    ]
  }
};
atlasIdeas.push(...[
  {
    "subject": "websites",
    "kind": "ABM prototype · 14 November",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ]
    ],
    "id": "abm-vertical",
    "mapLabel": "6a · Industry · Cover a shift",
    "mapPoint": [
      0.19,
      0.59
    ],
    "mobilePoint": [
      0.22,
      0.58
    ],
    "title": "It’s seven in the morning. A technician calls in sick.",
    "summary": "You run dispatch at Northline. The first appointment is at eight. There are three jobs to move and the person taking them over has never been to any of the sites.",
    "sections": [
      [
        "You’ve got the schedule open",
        "Mill Lane looks easy. There’s a gap at two and the van will be round the corner anyway. You drag the job into the gap. That’s exactly when I’d like you to see the line about the key."
      ],
      [
        "What I’d put on a page for heating contractors",
        "I’d show you the morning you’ve just had. Move one job and see what goes with it. Who lets the technician in? Which unit needs servicing? Can they get the last service report on their phone once they’re up on the roof?"
      ]
    ],
    "trailFrom": "abm-playbook",
    "detail": "That’s one van sorted. I’d leave you a checklist for the other two appointments.",
    "nextStop": "abm-match",
    "entry": "vertical"
  },
  {
    "subject": "websites",
    "kind": "ABM prototype · 14 November",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ]
    ],
    "id": "abm-pain",
    "mapLabel": "6b · Problem · A second trip",
    "mapPoint": [
      0.51,
      0.63
    ],
    "mobilePoint": [
      0.76,
      0.57
    ],
    "title": "Why did we send the van back?",
    "summary": "You’re going through Friday’s timesheets at Northline. Mill Lane appears twice. The customer’s paying for one service call. You’re paying for both trips.",
    "sections": [
      [
        "Put the booking beside the job sheet",
        "The customer told us about the caretaker. The technician turned up when we said to. Before I ask anyone to be more careful, I’d like to see the form dispatch fills in. Is there even a place for that note?"
      ],
      [
        "Take another nine jobs",
        "Suppose the next technician went back because a part was out of stock. We could have sent the entire booking email to the van and we’d still have made that trip. How many of the other eight could we have saved?"
      ]
    ],
    "trailFrom": "abm-playbook",
    "detail": "I’d give you the worksheet I’d want beside those timesheets. Start with who knew what, and when.",
    "nextStop": "abm-match",
    "entry": "pain"
  },
  {
    "subject": "websites",
    "kind": "ABM prototype · 14 November",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ]
    ],
    "id": "abm-solution",
    "mapLabel": "6c · Solution · Follow the note",
    "mapPoint": [
      0.83,
      0.59
    ],
    "mobilePoint": [
      0.24,
      0.68
    ],
    "title": "There’s a lovely arrow on the diagram",
    "summary": "You look after Northline’s dispatch system. Somebody has sent you a link to a page about connecting it to the technicians’ phones. There’s an arrow running between the two. What goes through it?",
    "sections": [
      [
        "Move Mill Lane from two to ten",
        "The new time appears on the phone. Now ask the dispatcher to add “The caretaker has the only roof key.” Does that line come through too?"
      ],
      [
        "One more thing",
        "Put the phone in flight mode. Change the appointment again. When the technician gets a signal, which version do they see? That’s the bit of the demo I’d want to stay for."
      ]
    ],
    "trailFrom": "abm-playbook",
    "detail": "I’d take a checklist into the meeting with both suppliers. On the first line I’d write “access note” and leave a space for each of them to answer.",
    "nextStop": "abm-match",
    "entry": "solution"
  },
  {
    "subject": "websites",
    "kind": "ABM prototype · 14 November",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ],
      [
        "6sense · Company Identification API FAQ",
        "https://support.6sense.com/company-identification-api-faq"
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ]
    ],
    "id": "abm-match",
    "mapLabel": "7 · Who opened the link?",
    "mapPoint": [
      0.51,
      0.79
    ],
    "mobilePoint": [
      0.73,
      0.78
    ],
    "title": "Which of those three people came back?",
    "summary": "I’ve just given you three perfectly good reasons to open the Mill Lane job. Now I’m back at my desk and the only name I’ve got is Northline Maintenance.",
    "sections": [
      [
        "A shared computer at the dispatch desk",
        "Imagine the morning dispatcher opens the job sheet, leaves it on screen and goes for lunch. The afternoon dispatcher takes over. I could recognise the browser down to the last detail and still welcome the wrong person back."
      ],
      [
        "What the prototype assumes",
        "In the example below, a work email supplied on an earlier visit links the browser to Northline’s customer record. I’d want to see when and how we made that match and how much confidence to put in it. If all I have is a company name, I’d keep the visits separate."
      ],
      [
        "Try taking the name off",
        "The contractor page still shows a schedule. The integration page still has a diagram. I can make a pretty good guess about what to put beside each one."
      ]
    ],
    "trailFrom": "abm-vertical",
    "detail": "But would I interrupt somebody to offer it?",
    "nextStop": "abm-offer",
    "alsoFrom": [
      "abm-pain",
      "abm-solution"
    ],
    "abmExample": true
  },
  {
    "subject": "websites",
    "kind": "ABM prototype · 14 November",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ]
    ],
    "id": "abm-offer",
    "mapLabel": "8 · The little box",
    "mapPoint": [
      0.81,
      0.86
    ],
    "mobilePoint": [
      0.27,
      0.82
    ],
    "title": "I interrupted you because…",
    "summary": "You’re halfway down the Mill Lane example. You’ve just got to the part about the key. Up comes a little box asking if you’d like to talk to sales.",
    "sections": [
      [
        "I know what I’d do with that box",
        "I’d close it. I’m still trying to work out how often this happens to us. Give me a second to get the timesheets out."
      ],
      [
        "Now try the sentence again",
        "I interrupted you because I’ve got a way to go through ten of those jobs before your next dispatch meeting. You can open it here. I don’t need your email address."
      ],
      [
        "Would you leave it on the page?",
        "I’d start with a link beside the example. If I tried a slide-in, I’d wait until you reached the relevant bit, show it once and leave you alone after you opened or dismissed it. You can try all three offers below."
      ]
    ],
    "trailFrom": "abm-match",
    "detail": "For the next part, take the visitor who opened the article about repeat trips. A week later the same browser turns up on the page about shared job records. Would you offer the worksheet again?",
    "nextStop": "abm-return",
    "abmExample": true
  },
  {
    "id": "abm-return",
    "trailFrom": "abm-offer",
    "nextStop": "abm-evidence",
    "mapLabel": "9 · Back at Northline",
    "mapPoint": [
      0.5,
      0.97
    ],
    "mobilePoint": [
      0.26,
      0.92
    ],
    "subject": "websites",
    "kind": "ABM prototype · 14–15 November",
    "title": "It’s Monday. Company seven is back.",
    "summary": "Last week somebody at Northline Maintenance opened an article about sending the van out twice. Today somebody’s looking at shared job records. You’re looking after this account. Would you call?",
    "returnJourney": true,
    "sections": [
      [
        "Try one small change",
        "Keep the two visits exactly as they are. In the sales view, switch from “We haven’t spoken yet” to “Can we keep our dispatch system?” A moment ago I was leaving five questions on the website. Now I’m asking a specialist for twenty minutes."
      ],
      [
        "Now take the visits away",
        "If I promised Northline an answer on Friday, I still owe them one on Monday. I could lose every page view in the history and know exactly what I need to do."
      ],
      [
        "So what did the website do?",
        "It gave us a job we could both point to. Instead of spending the first ten minutes of the call trying to explain what we mean by a connection, we can put the phone on the table and move Mill Lane to ten."
      ]
    ],
    "detail": "There’s one part of this story I can’t play out in the prototype. Would anyone at a real company send that job sheet to a colleague?",
    "sources": [
      [
        "The returning account · 14 November 2026",
        null
      ],
      [
        "The sales view · 15 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-pain",
        "Find the trip that a better job sheet could have prevented."
      ],
      [
        "abm-solution",
        "Follow a change from dispatch to the technician’s phone."
      ]
    ]
  },
  {
    "subject": "websites",
    "kind": "ABM · Evidence and a proposed test",
    "sources": [
      [
        "My notes on the three landing pages · 14 November 2026",
        null
      ]
    ],
    "related": [
      [
        "abm-playbook",
        "Compare the three ways into the same job."
      ],
      [
        "website-purpose",
        "Decide what you want the page to help a buyer do."
      ]
    ],
    "id": "abm-evidence",
    "mapLabel": "10 · The email I wanted",
    "mapPoint": [
      0.2,
      0.96
    ],
    "mobilePoint": [
      0.74,
      0.98
    ],
    "title": "I can write that email now",
    "summary": "Imagine this in your inbox on Monday morning. “Have a look at the note about the roof key. Can ours do this?”",
    "sections": [
      [
        "The person who gets the link",
        "At the start I was trying to imagine somebody forwarding a picture of their own logo. Now I can see a dispatcher sending the Mill Lane job to the person who looks after their software. I can even picture the reply. “It sends the time. I’ll have to check about the note.”"
      ],
      [
        "What I could actually find out",
        "Northline is fictional. That exchange is the one I’d like the page to earn. I may never see an internal email like it, but I can ask sales to keep track of the questions that reach us."
      ],
      [
        "The first test I’d run",
        "Give half the eligible companies the usual page and half the same page with the job sheet. What share of each group gets in touch with a specific question about using the product? I’d count “Can our dispatch system send the access hours?” once for that company, however many times they opened the page."
      ]
    ],
    "trailFrom": "abm-return",
    "detail": "I started with a hundred companies and a blank page for each one. If you gave me the afternoon, I’d spend it getting that one job sheet right.",
    "studies": [
      {
        "title": "Samsara · What’s being tracked?",
        "result": "36% higher lead-to-opportunity conversion",
        "body": "For construction visitors, Samsara changed the headline from fleet tracking to tracking construction equipment. Webflow reports that a larger share of leads became sales opportunities. The part I’d take back to Northline is the wording. A dispatcher might well search for repeat trips before looking for a shared job record.",
        "url": "https://webflow.com/customers/samsara",
        "source": "Read Webflow’s Samsara case study"
      },
      {
        "title": "Simpro · Which way in?",
        "result": "Visitors were 3× as likely to engage on industry paths",
        "body": "Mutiny reports that Simpro compared industry pages with general solution pages. The report leaves “engage” undefined. I’d want to know how many contractors reached something they could use on the next job.",
        "url": "https://www.mutinyhq.com/case-studies/simpro",
        "source": "Read Mutiny’s Simpro case study"
      },
      {
        "title": "Ontotext · Who saw the original?",
        "result": "301% higher conversion reported over two months",
        "body": "Webeo describes a 50/50 split between standard and personalised pages for a government and public sector audience. It gives neither the starting rate nor the number of visitors. I’d borrow the test design and work out my own baseline.",
        "url": "https://www.webeo.com/resources/the-power-of-a-b-testing-with-website-personalization-examples/",
        "source": "Read Webeo’s account of the Ontotext test"
      },
      {
        "title": "HubSpot · What happened after the click?",
        "result": "192% higher click-through rate",
        "body": "HubSpot compared slide-ins with invitations at the foot of ten blog posts for a month. Conversion after the click fell. The article gives conflicting accounts of whether submissions rose, so I’d leave that result open.",
        "url": "https://blog.hubspot.com/marketing/how-to-add-a-slide-in-call-to-action-to-your-blog-posts",
        "source": "Read HubSpot’s original slide-in test"
      }
    ],
    "testNotes": [
      [
        "Who sees which page",
        "I’d assign accounts at random and keep each on the same version across visits. If I could only recognise browsers, I’d run a separate test and report the results at browser level."
      ],
      [
        "Before the first visit",
        "I’d agree with sales on which enquiries qualify, check the current rate and decide how much improvement would be worth the work. I’d use those figures to plan the sample, set the follow-up period in advance and check that both groups get comparable traffic."
      ],
      [
        "Two questions for later",
        "Does an industry page help more people find the example? Does a slide-in help more people use it? I’d test those separately, keeping the resource the same and counting dismissals as well as opens. The four published comparisons below measure different outcomes. None gives me a result for Northline."
      ]
    ]
  }
]);

// Demo events are explicit interactions within the fictional scenario, never visitor tracking.
const abmPilotOffer = {
  offer: 'Could one line on the job sheet save a trip?',
  resourceTitle: 'A one-month pilot for the dispatch team',
  reason: 'Try recording access hours with one dispatch team. Count the trips they make twice because nobody could get in.',
  cta: 'Open the pilot plan →',
  content: [
    'Choose one team and one type of service call.',
    'For the past month, count jobs that needed a second trip because the technician couldn’t get in. Divide by all comparable jobs.',
    'Add the access window and keyholder to the job sheet. Dispatch checks both before confirming a time.',
    'Ask the technician to flag any missing detail before setting off.',
    'For the next month, record each reason for going back. Recalculate the rate and compare the two months.',
    'Review the exceptions with dispatch and the technicians. Did the new field help? What else changed between the two months?'
  ]
};
function selectAbmJourneyOffer(events, page) {
  if (page === 'pain') return {...abmEntries.pain, triggerLabel:'Preview the worksheet offer', cta:'Open the worksheet →', decision:'I’d offer a worksheet here. Was this a one-off, or does the same detail keep getting lost?'};
  if (events.some(event => event.id === 'diagnosis-read')) return {...abmPilotOffer, triggerLabel:'Preview the pilot plan', decision:'Last week’s visit gives me a reason to offer a small test. How often would adding the access hours save a second trip?'};
  return {...abmEntries.solution, cta:'Open the checklist →', decision:'With only the integration page to go on, I’d offer a checklist for connecting two systems.'};
}

// Proposed sales decisions for the fictional scenario; no CRM writes or outbound messages.
const abmSalesContexts = {
  unknown: {
    label: 'We haven’t spoken yet.',
    evidence: 'We have two website visits and no request for a conversation.',
    offer: 'Leave five questions on the site',
    previewTitle: 'Five questions for the dispatch team',
    reason: 'Would a trial be worth your time? Pick one team and work through these questions together.',
    decision: 'I’d let Northline decide whether to start a conversation.',
    channel: 'On the website, alongside the plan. No email or call.',
    owner: 'Marketing publishes the questions. The account owner checks for any existing conversation.',
    cta: 'Open the five questions →',
    content: [
      'Which jobs most often need a second trip?',
      'What detail would have saved the last one?',
      'Who had it, and where did they keep it?',
      'Which team could try a change for a month?',
      'How many trips would you need to save to make it worthwhile?'
    ],
    draft: 'Think of the last job that took two trips. Would a change to the job sheet have saved you the second one? Try these five questions with your team.',
    success: 'Does someone describe a problem they want help with?'
  },
  integration: {
    label: '“Can we keep our dispatch system?”',
    evidence: 'Northline needs to check compatibility. We haven’t verified it yet.',
    offer: 'Trace one job together in 20 minutes',
    reason: 'Bring an example booking. We’ll trace it from dispatch to the technician’s phone and list what still needs checking.',
    decision: 'The answer depends on which fields the two systems can exchange. I’d check the access note first.',
    channel: 'Reply in the existing conversation.',
    owner: 'The account owner brings in a specialist who can check the connection.',
    cta: 'Open the 20-minute agenda →',
    content: [
      'Before the call, pick a sample booking and name both systems.',
      '0–5 min · Find the appointment time and the note about access.',
      '5–12 min · Trace both fields from dispatch to the phone.',
      '12–17 min · List any missing fields, permissions or connections to verify.',
      '17–20 min · Agree who will check each gap and when Northline can expect an answer.'
    ],
    draft: 'Can we take 20 minutes to follow one booking from your dispatch system to a technician’s phone? I’d like to check whether the access note travels with the appointment time.',
    success: 'Can we tell Northline which fields transfer and what would still need work?'
  },
  ready: {
    label: '“We have a team in mind. Can you help us run a trial?”',
    evidence: 'Northline has a team and has asked for help. Dates and scope are still open.',
    offer: 'Draft a one-team pilot in 30 minutes',
    previewTitle: 'Plan a trial with one team in 30 minutes',
    reason: 'Bring the dispatcher and a technician. Leave with a one-page brief for a trial you can both review.',
    decision: 'They’ve asked to get started. I’d use the time to agree what would make the trial worthwhile.',
    channel: 'Propose a working session in the existing conversation.',
    owner: 'The account owner drafts the brief. Northline chooses who will lead the trial.',
    cta: 'Open the 30-minute agenda →',
    content: [
      'Bring examples of recent jobs that needed a second trip.',
      '0–10 min · Choose one team, one job type and one cause to address.',
      '10–20 min · Agree what dispatch will record, what technicians will check and who handles gaps.',
      '20–30 min · Set the starting rate, a target and a review date.',
      'Share the brief for approval before scheduling the trial.'
    ],
    draft: 'Could we bring a dispatcher and a technician together for half an hour? Let’s pick a job they had to visit twice and agree how we’ll tell whether the change helped.',
    success: 'Has Northline agreed to the brief, named a lead and set a review date?'
  }
};
function selectAbmSalesOffer(events, context) {
  if (!events.some(event => event.id === 'pilot-opened')) return null;
  return abmSalesContexts[Object.hasOwn(abmSalesContexts, context) ? context : 'unknown'];
}
