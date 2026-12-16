// Atlas notes. Each related reading names its reason.
const atlasSubjects = {
  websites: 'Websites and buyers',
  research: 'Markets and research',
  making: 'Creative methods and stories',
  agents: 'AI and software'
};


const nightSailboatStudy = ['November 6 · A star above the boat','Look to the right of “Marketing growth. Website systems.” The sailboat sits low on the water. A bright star breaks through the clouds above it. At the foot of the full scene, a line from John Masefield’s Sea-Fever puts the two together: “and a star to steer her by”.',{src:'site-editions/v10-night-canon.jpg',alt:'Cream lettering at the left of a dark sea. On the right, a small sailboat sits below a bright star in the storm clouds.',caption:'Explore the November 6 night draft',href:'site-editions/v10-night-canon.html'}];
const hermesPortraitStudy = ['A face drawn in small marks','I remember the visual reference coming from Hermes Agent. These two examples show the style I remember. The exact image Petar saw is still unknown. The first is the portrait on the “Persistent Memory” card. Look at the cheek beneath the eye: short pale marks pick out the light, while the shadow beside the nose falls almost completely black.',{src:'site-editions/hermes-persistent-memory.webp',alt:'A monochrome sculpted face on black. Rows of small pale marks pick out the curls, eyes and cheek.',caption:'“Persistent Memory” artwork · Nous Research, Hermes Agent website',href:'https://hermes-agent.nousresearch.com/'}];
const hermesBackdropStudy = ['A second reference in blue','Hermes Desktop uses this illustration as a faint backdrop. Shown here at its original contrast, a small figure climbs a flight of steps. The lit edges of the steps are bare cream. Broken blue marks give the stone its shadows. You can already see how much shape two colours can carry.',{src:'site-editions/hermes-desktop-backdrop.webp',alt:'A small figure on pale steps beside a much larger sculpted figure. Textured blue ink describes the stone and the shadows.',caption:'View the original backdrop in the Hermes Desktop archive',href:'https://github.com/NousResearch/hermes-agent/blob/51c68d4ab1a9e3c62fb1048fccb84144c409f0e7/apps/desktop/public/ds-assets/filler-bg0.jpg'}];
const dottedSailboatStudy = ['Petar applies the marks to the same sailboat','Find the sail on the right, then follow the bright strip of water beneath it. Both appear in the original night scene. Petar’s saved page contains a smaller copy of that very image. In the Perspective section he renders its dark areas with heavier blue marks and lets white show through the light. You can still locate the boat by the shape of its sail.',{src:'site-editions/petar-dotted-sailboat.png',alt:'The original seascape rendered in small blue marks, with storm clouds on the left and the triangular sail on the right.',caption:'See the dotted sailboat in the working Perspective section',href:'../index.html#approach'}];
const petarSkyStudy = ['November 9 · The dots become the opening sky','Now look at the clouds above the headline. Petar uses the same dots and crosses here, with room for the words in the middle. The browser draws this sky separately. The sailboat image itself appears one section below. Masefield’s line, once at the foot of the night scene, now sits just above the title.',{src:'personal-home-hero.jpg',alt:'Blue marks form a cloud bank around the centered headline “The work behind the website.” The Masefield quotation sits above the title.',caption:'Explore the finished homepage',href:'../index.html#top'}];

const atlasIdeas = [
  {
    id:'quartermaster', mapPoint:[0.34,0.74], mapLabel:'1 · The missing hour', nextStop:'website-purpose', subject:'websites', kind:'The quartermaster · 1 of 4',
    title:'“Cleared harbour at four.”',
    summary:'Give me those four words in a ship’s log and I could spend all afternoon imagining the hour they left out.',
    sections:[
      ['Three in the morning', 'Six casks of drinking water still on the quay. The captain means to catch the tide. One of the men has been hauling on a wet rope for two hours. He knows exactly whose turn it is. He heads for the hatch.'],
      ['“Let him sleep.”', 'The quartermaster takes a turn on the rope himself. The man asleep below grew up rowing out before dawn to help his father lift the nets. In daylight half the crew could take the ship through the shoals. In the dark there’s only him.']
    ],
    detail:'By the time the captain gives the order, the water’s aboard and the man who knows the channel is at the helm. Under those four words in the log there’s room for one signature. The captain’s.',
    sources:[['The quartermaster’s place · How pirate crews divided authority','../notes/quartermaster.html']],
    related:[['camouflage','Read the entry in the other log.'],['abm-playbook','A technician crosses town with an address and a time. What did the dispatcher leave out?']]
  },
  {
    id:'website-purpose', mapPoint:[0.58,0.47], mapLabel:'2 · Can we just move the form up?', trailFrom:'quartermaster', nextStop:'brand', subject:'websites', kind:'The quartermaster · 2 of 4',
    title:'“Can we just move the form up?”',
    summary:'A website has a log too. I can tell you who moved the form and the exact minute they did it. I’d quite like to sit in on the hour before that change.',
    sections:[
      ['Nine o’clock', 'Say we make software for restaurants. It helps managers find cover when somebody calls in sick. Sales has had another call from someone who went looking for the demo form and found the phone number in the footer first. Fair enough. Move the form up.'],
      ['Twenty past nine', 'Product wants the tour above the form. They’ve spent half the week giving hour-long demos to people who keep asking a question the tour was supposed to answer.'],
      ['Company policy for the afternoon', 'Send both requests to the same developer and whoever writes last gets to decide what the company thinks is important. At least as far as anyone visiting the site can tell.']
    ],
    detail:'This is the bit of a website brief I’d happily spend the morning on. Who rang the number in the footer? And what was the question that kept coming up in the demos?',
    sources:[['What the F do you want your website to do? · The briefing guide','../notes/website-purpose.html']],
    related:[['quartermaster','Go back to the hour missing from the ship’s log.'],['abm','What would change if I knew which company you worked for?']]
  },
  {
    id:'brand', mapPoint:[0.78,0.23], mapLabel:'3 · Six months and ten seconds', trailFrom:'website-purpose', nextStop:'camouflage', subject:'websites', kind:'The quartermaster · 3 of 4',
    title:'Six months and ten seconds',
    summary:'Take the man who rang. He runs a restaurant. For six months the owner of the place across the street has been telling him how much easier his Fridays are since he started using an app to fill shifts.',
    sections:[
      ['Give him the form', 'He’s finally asked his neighbour for the link. Put the form where he can see it and he’ll book a demo in ten seconds. I could make a lovely report out of those ten seconds. How much credit do you suppose his neighbour would get?'],
      ['Across town, a table of twelve', 'At four last Friday, a waiter called in sick. His manager had a table of twelve coming at seven and spent forty minutes on the phone finding cover. It’s Monday morning. She’s just come across the same app for the first time.'],
      ['She plays the tour twice', 'A manager taps an empty shift. Six waiters get a message. One replies “Yes” and his name appears on the rota. The second time through, she hits pause the moment that word appears.']
    ],
    detail:'She books an hour with the team to ask a question that takes about five seconds. “Can you show me the Friday when nobody says yes?”',
    sources:[['When does the brand sell? When does the website?','../notes/brand-and-website.html']],
    related:[['website-purpose','Why two people wanted the same space on the homepage.'],['quartermaster','Read all four notes from the beginning.']]
  },
  {
    id:'camouflage', mapPoint:[0.26,0.25], mapLabel:'4 · The Friday nobody says yes', trailFrom:'brand', subject:'websites', kind:'The quartermaster · 4 of 4',
    title:'The Friday nobody says yes',
    summary:'Run the tour again. It’s four o’clock at the restaurant. A shift goes out to six waiters. This time it stays open.',
    sections:[
      ['At a quarter past four', 'Her phone buzzes. “Shift still open. Four declined. Two haven’t seen the message.” She knows which two to ring first. And now she’s got a much better question for Sales. “Can I get that alert after five minutes?”'],
      ['I’d move the form up', 'The man with the recommendation can get straight to it. For her I’d keep the tour right beside it and put those fifteen minutes back in. Funny that the most interesting thing we can show her is the bit of the job she’ll still have to do herself.'],
      ['One last request', 'I’m halfway through writing “Can we just make a second version of the tour?” when I notice the table of twelve has gone missing.'],
      ['What I’d send the developer', '“She’s got twelve people coming at seven. She’s down a waiter. She’s watched our tour twice and she still has no idea what happens if nobody takes the shift. How would you show her?”'],
      ['The reply I’d love to get', '“Why make the whole thing twice? Let her change the one word she paused on.”']
    ],
    shiftReply:{
      question:'“Can you be here by seven?”',
      yes:'4.01 pm · Shift covered. The waiter’s name goes on the rota.',
      no:'4.15 pm · Shift still open. Four declined. Two haven’t seen the message.'
    },
    detail:'Friday’s entry in the change log reads “Made one word clickable.”',
    sources:[['Read “Sell by camouflaging intent”','../notes/sell-by-camouflage.html']],
    related:[['quartermaster','The other four words, in the ship’s log.'],['brand','Meet the two people who came to the same page.'],['abm-playbook','One missing line sends a technician across town.']]
  },
  {
    id:'healthcare', mapPoint:[0.43,0.52], mapLabel:'Comparing 60 companies', trailFrom:'market-shift', subject:'research', kind:'Research in progress',
    title:'Which healthtech companies might need help with their websites?',
    summary:'I picked 30 healthtech companies and 30 in cybersecurity. With help from my AI agents I went looking for signs that somebody was doing serious work on their site.',
    detail:'Five on one side, four on the other. That’s close enough to make me suspicious of my own theory. I still need to find out who’s using Webflow and who actually has money for outside help.',
    sources:[['The comparison of 60 companies', null],['The separate list of nine pharma leads', null]],
    related:[['market-shift','Go back to the observation that prompted the comparison.'],['vertical-method','See how the comparison led to a proposed test for other industries.'],['pharma','See why the nine pharmaceutical leads were counted separately.']]
  },
  {
    id:'market-shift', mapPoint:[0.7,0.26], mapLabel:'Market selloff',subject:'research',kind:'Starting question',
    title:'What could a market selloff tell us about future website work?',
    summary:'I was looking at a market selloff and somehow ended up wondering who was going to need a website.',
    detail:'It’s a big jump. I’d need to check the dates and indices first. Then I’d look for the moment somebody opens a role, puts money aside or starts looking for an outside team. Can you spot that before the brief goes out?',
    sources:[['How the question was reconstructed', null]],
    related:[['healthcare','Follow the first comparison, where my AI agents and I looked for those signs at individual companies.']]
  },
  {
    id:'vertical-method', mapPoint:[0.23,0.21], mapLabel:'Testing buyer demand', trailFrom:'healthcare',subject:'research',kind:'Proposed method',
    title:'How could you tell whether an industry will buy website services?',
    summary:'If a company hires a Webflow developer, do I put them on my list or take them off it?',
    detail:'They’ve given me two clues. There’s work to do. And they might be planning to do it all themselves. I’d take a few of those job posts into a conversation with the people hiring and see which way I got it wrong.',
    sources:[['The proposed research method', null]],
    related:[['healthcare','The healthtech comparison exposed the gap between seeing website activity and finding a buyer.']]
  },
  {
    id:'pharma', mapPoint:[0.62,0.78], mapLabel:'Nine pharma leads', trailFrom:'healthcare',subject:'research',kind:'Research note',
    title:'Where did pharmaceutical website leads turn up?',
    summary:'Nine leads turned up around pharma. The interesting part was where the Webflow work was hiding.',
    detail:'Some of it was at companies serving the industry. Does the manufacturer buy the same way? I can’t tell from this list. I kept the nine separate because I’d found them differently from the sixty in the first comparison.',
    sources:[['The nine-lead discovery note', null]],
    related:[['healthcare','Return to the two groups that my AI agents and I screened in the original comparison.']]
  },
  {
    id:'dice', mapPoint:[0.16, 0.15], mobilePoint:[0.23, 0.06], mapLabel:'1 · The first question',subject:'making',kind:'Working creative tool',
    title:'How do you get AI to go beyond the words you give it?',
    summary:'“Basic ai is not creative enough.” That was my opening complaint to Gemini. It came back with five perfectly sensible ways to get unstuck. I kept thinking about what happens when you cut a deck of cards.',
    sections:[
      ['Oblique Strategies: introduce a constraint','Brian Eno and Peter Schmidt published their Oblique Strategies deck in 1975. Each card offered a short instruction or dilemma for a creative block. Gemini adapted the principle to a prompt by ruling out the most familiar solution, borrowing a tone from elsewhere and solving the problem through an unfamiliar mechanism. A constraint has a practical purpose here. If the obvious answer breaks a rule, the model has a reason to try another. The person writing the brief still chooses what to rule out.'],
      ['Multi-perspective critique: let the objections differ','Gemini called this the “Pixar Braintrust Model”. It suggested giving one draft to a pragmatist, an experimental artist and a devil’s advocate, then rewriting it in light of their disagreement. The pragmatist might ask whether an idea can be made. The artist might ask whether it is worth making. These are roles played by one model, so the useful evidence is what changes in the draft after each objection.'],
      ['Re-classification: borrow a structure','One example was to design the first session of a software product using the pacing of a hero’s journey. The analogy can change when a person meets a difficulty, gets help or experiences a first success. If the stages stay exactly where they were and only their names change, the analogy has done little work.'],
      ['Recursive looping: revise the rule behind a draft','Generate five concepts, pick the strangest, and ask what assumption it still shares with the obvious ones. Then write it again with that assumption broken. Each round supplies material for the next. This distinction would matter in the wolf test, where a more elaborate picture still preserved the original composition.'],
      ['Semantic deconstruction: describe the effect','Gemini took the vague request for an “engaging” pitch introduction and made it concrete. Start halfway through a mistake. Use short sentences. Let the listener sense that something has been left unsaid. The writer can inspect the result and judge whether it creates tension. Later, Gemini tried the same move on the word “wolf”, with quite different consequences.']
    ],
    detail:'What if I asked a question and let a tarot reading happen backstage? I wanted my hand in the shuffle. Gemini suggested giving it the first five words I saw around me. Fine. Let’s see what you do with them.',
    sources:[['Read the opening exchange (transcript excerpts)','dice-origin.txt'],['Try D.I.C.E. in an AI chat','../dice.html'],['Read the later rules for the draw','https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md']],
    related:[['dice-wolf','Follow the image test: same request, same five words, different picture.'],['four-brothers','A proposed next experiment would have four reviewers examine what someone made with the cards.'],['trust','Read the later essay that compares a card draw with a recorded Banana Wars match.']]
  },
  {
    id:'dice-wolf', mapPoint:[0.47, 0.1], mobilePoint:[0.74, 0.13], mapLabel:'2 · The wolf test', trailFrom:'dice',subject:'making',kind:'Gemini experiment',
    title:'I gave it a wolf and a roof. Guess what I got.',
    summary:'My prompt was vague on purpose. “i want to create an image, visually striking, out of this world, never seen before, introducing new color, just beautiful”. I was testing the randomness. The only other thing I gave Gemini was five words to shuffle the cards.',
    detail:'I wrote “This sounds good”. A pretty calm way of putting it, considering how excited I was. Gemini attributed the sanctuary to the Nine of Pentacles, the fracture to the Three of Swords and the close-up to the High Priestess. I could see what had changed in the prompt. I still had to find out whether the trick would work twice.',
    sources:[['Read the corrections and compare the two prompts','dice-origin.txt'],['Read the instructions for a D.I.C.E. session','https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md']],
    related:[['dice-trials','Follow the five-word method into a homepage, a game and another image.'],['dice','Go back to the five creative processes in the opening exchange.']]
  },
  {
    id:'dice-trials', mapPoint:[0.79, 0.16], mobilePoint:[0.25, 0.24], mapLabel:'3 · Field tests', trailFrom:'dice-wolf',subject:'making',kind:'Gemini experiments',
    title:'Would the five-word method work on another brief?',
    summary:'The white stone worked once. I had a lot more questions for Gemini. Could I take the same idea into a homepage, a career decision, a game?',
    sections:[
      ['A satirical agency homepage','I wanted an agency site that looked impeccably respectable until you realised it was satire. The five words were “pentagon, viscose, pellets, broom, saps”. Gemini took slick language from viscose and swept data away with the broom. There it was again. Even when I liked the answer I could see the words in it.'],
      ['Trying the method on advice','I tried a career question with “despise, caravel, blending, sock, juice”. The reading suggested turning finished work into a case study. Sensible enough. I can show you the suggestion. I can’t tell you what difference it made.'],
      ['A game built on sand','Then I asked for a game. I gave it “sand, markpliers, forklift, zion, poof”. It came back with Granular Apex. You move heavy cargo across a bed of shifting sand. My next question took five words too. “why did you use sand?”'],
      ['An orchid field seen through glass','For Petar’s image, the brief already specified pastel orchids, one blue bloom in focus and a glass-like blur. The five words were “komp, ekran, telefon, mis, tastatura”. Gemini borrowed backlighting from a screen and repeated patterns from a keyboard. The flowers stayed central, yet the explanation still traced their treatment to the seed. The glass effect was already in the brief, so the finished description alone could not establish what the five words had contributed (pp. 21–22).'],
      ['Putting the rule into writing','I asked for instructions I could paste into a document and later for a version I could try with another model (pp. 19–24). The exported prompt still invited the AI to extract sensory qualities from the words. The later D.I.C.E. specification gives them one precise job. Code converts the words into a number that determines the cards. Once dealt, the cards and the brief supply the material for the reading. Repeating the words lets someone check the draw.']
    ],
    detail:'The wolf trial supplied a striking example. The sand trial supplied a way to catch the old habit when it returned. That leaves a design question for the next stop. How do you show the difference between the starting point chance gives you and the direction you decide to take?',
    sources:[['Read the trial notes and page references','dice-origin.txt'],['Read the rules of the later draw','https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md']],
    related:[['dice-coin','See how the design gives the draw and the human decision a face each.'],['dice-wolf','Revisit the one trial that held the five words constant.']]
  },
  {
    id:'dice-coin', nextStop:'dice-seed', mapPoint:[0.88, 0.34], mobilePoint:[0.75, 0.3], mapLabel:'4 · The coin', trailFrom:'dice-trials',subject:'making',kind:'Illustrated object',
    title:'Who put Cassiopeia on the coin?',
    summary:'I wanted a coin with two faces. On one side, the part of life that happens to you by chance. On the other, the direction you have the guts to pick for yourself. I took that idea to Claude on 11 October.',
    sections:[
      ['A small detail in the first website brief','Two days earlier I’d suggested hiding a coin or an astrolabe somewhere on my homepage. My little crew of AI agents already had their marks. Killick had a brass coin with a giving hand. Metis had an astrolabe. I had five irregular dots. I asked Claude to keep all three marks intact.'],
      ['Claude named the object and set the course','Claude proposed “The Reckoning Coin”. The name came from dead reckoning, where a navigator estimates a position from a known starting point and a chosen heading. Claude called the faces Bearing and Seed and suggested putting Bearing first on the personal site and Seed first in D.I.C.E. The compass line points to 022.5°, north-northeast. The off-north heading is a choice someone has made. A later review explicitly asked to keep that angle.'],
      ['I recognised a constellation','Looking at the proposal that afternoon, I asked, “oh my god can we use it? should we connect the 5 stars to cassiopeia ?” Claude redrew the stars from their sky positions, varied their sizes by brightness and added a dashed line towards Polaris. Cassiopeia gave the Seed face a practical role in the drawing. The stars help you find north. Turn the coin and the compass shows where you have chosen to go.'],
      ['When the five stars became five words','The October 11 study kept the Captain’s five-dot mark as a separate emblem. On October 23 the D.I.C.E. story page gave readers a more specific way to read the stars on this coin: one for each word they bring to the draw. That line ties the finished object back to the creative experiment.']
    ],
    detail:'In the Atlas you can trace the finished drawing back to five marks and a constellation, then turn the coin. The earlier stages are reconstructed drawing studies.',
    sources:[['Toss the coin and explore its design','../identity-studies/reckoning-coin-cassiopeia.html'],['See the October 23 five-word story page','../dice-story.html'],['Try D.I.C.E. in an AI chat','../dice.html']],
    related:[['personal-site','See the rejected homepages, the boat at sea and the sky above the eventual headline.'],['dice-trials','Return to the experiments that established what the five words should do.']]
  },
  {
    id:'personal-site', nextStop:'site-precision', mapPoint:[0.12,0.42], mobilePoint:[0.20,0.10], mapLabel:'The brief',subject:'websites',kind:'Design history',
    title:'What did I want you to see in my work?',
    summary:'This whole thing started because I wanted an excuse to try Source by Webflow. I could put everything I do in one place. Easy. Then I had to figure out how to explain what I actually do.',
    sections:[
      ['October 9 · Three homepages and a new brief','On 9 October Hermes gave me three directions. I was on my phone when I wrote back, “I hate all three directions.” Harsh, I know. I wanted room to breathe. More importantly, I wanted you to see why I made a particular call. I’d written it down that afternoon, typos and all. “a prsentation of good work how everything is connected and built with reason.”'],
      ['October 11 · The detail becomes an object','I thought a coin might be a nice little detail. Two days later I was talking to Claude about Cassiopeia, a compass bearing and which side you ought to see first. We ended up giving the website the compass and D.I.C.E. the stars.'],
      ['October 11 to November 6 · A boat small enough for the sea','Look how small the boat is. That’s the whole thing for me. In the November walkthrough I put it in Serbian. “sitni si u velikom strašnom moru ali hrabar jer imaš cilj”. You’re tiny in this huge, frightening sea, but you’re brave because you know where you’re going.',{src:'../assets/cinematic-sea.png',alt:'A lone sailboat beneath storm clouds and a bright star.',caption:'The cinematic preview image, added to the site archive on October 11.'}],
      ['November 9 · A sky made of dots and crosses','Petar, who designed the site with me, worked from the sailboat image. Inspired by the graphics of Hermes Agent, he gave the scene a dotted treatment. You can see the same sailboat in blue dots in the Perspective section. Above the title, the page draws a separate sky with the same marks. The ship and lighthouse appear in an engraving farther down the page.',{src:'personal-home-hero.jpg',alt:'The personal homepage with a dithered sky behind the headline The work behind the website.',caption:'The November editorial homepage, rendered from the recovered page. Its sky is drawn by the browser.'}]
    ],
    detail:'Open the homepage to see the sky at its original scale. The D.I.C.E. section farther down carries the line from the coin brief, “Chance opens. The bearing is yours.”',
    sources:[['Open the homepage','../index.html'],['See Petar’s ship-and-lighthouse engraving from the story section','personal-story-engraving.jpg'],['Read the dated archive references','dice-origin.txt'],['Open the first October 9 mockup','site-editions/v1-vercel-precision.html'],['Open the cinematic seascape','../assets/cinematic-sea.png'],['View the November 6 night draft','site-editions/v10-night-canon.html']],
    related:[['dice-coin','Read the exchange in which the five stars became Cassiopeia.'],['website-purpose','Read the website brief that starts with the decision a visitor needs to make.']]
  },
  {
    id:'site-precision', nextStop:'site-terminal', trailFrom:'personal-site', mapPoint:[0.36,0.13], mobilePoint:[0.73,0.16], mapLabel:'V1 · Precision', subject:'websites',kind:'Homepage proposal · October 9',
    title:'Vercel precision', summary:'Hermes set “I make Webflow sites measurably grow” in white and grey on black. Indigo carried the visitor’s eye to the consultation button.',
    edition:['site-editions/v1-vercel-precision.jpg','The first proposal, with a black background, a large white headline and an indigo button.','site-editions/v1-vercel-precision.html'],
    detail:'The reasons toggle opens the annotations attached to the headline, work samples and call to action. This was one of three alternatives I reviewed together that evening.',
    sources:[['Open the October 9 design','site-editions/v1-vercel-precision.html']],related:[['site-terminal','See how the same headline changes in a terminal.'],['site-verdict','Read my response to the three proposals.']]
  },
  {
    id:'site-terminal', nextStop:'site-registry', trailFrom:'personal-site', mapPoint:[0.41,0.40], mobilePoint:[0.28,0.31], mapLabel:'V2 · Terminal',subject:'websites',kind:'Homepage proposal · October 9',
    title:'Terminal ember', summary:'The second proposal turned the same promise into a command line. A cursor followed the headline, work appeared as a commit log, and booking a consultation looked like running a command.',
    edition:['site-editions/v2-terminal-ember.jpg','The second proposal presents the homepage in monospaced terminal type.','site-editions/v2-terminal-ember.html'],
    detail:'This is where the type I called “prgrammy” is easiest to see. My verdict came after reviewing all three designs.',
    sources:[['Open the October 9 design','site-editions/v2-terminal-ember.html']],related:[['site-registry','Open the third proposal from the same afternoon.'],['site-verdict','Read the review of all three.']]
  },
  {
    id:'site-registry', nextStop:'site-verdict', trailFrom:'personal-site', mapPoint:[0.24,0.74], mobilePoint:[0.75,0.38], mapLabel:'V3 · Registry',subject:'websites',kind:'Homepage proposal · October 9',
    title:'The Privateer Registry',summary:'Hermes used the crew’s maritime vocabulary throughout the third proposal. Projects became voyages in a ledger, and the visitor could seal a commission. The headline read “Growth, measured & built with reason”.',
    edition:['site-editions/v3-privateer-registry.jpg','The third proposal uses the look of a privateer’s ledger and a serif headline.','site-editions/v3-privateer-registry.html'],
    detail:'In the brief that followed, I kept a place for a small navigation mark. I wanted visitors to pay attention to the work that surrounded it.',
    sources:[['Open the October 9 design','site-editions/v3-privateer-registry.html']],related:[['site-verdict','Read the message I sent from my phone.']]
  },
  {
    id:'site-verdict', nextStop:'site-sailboat',trailFrom:'site-terminal',alsoFrom:['site-precision','site-registry'],mapPoint:[0.57,0.55],mobilePoint:[0.28,0.53],mapLabel:'Why all three fell short',subject:'websites',kind:'Design review · October 9',
    title:'Why did I reject all three?',summary:'“I hate all three directions. Dont like dark or at least on that setupx lacks breathing area. Hate prgrammy fonts”',
    sections:[
      ['The next three tries gave the words more room','I sent that message from my phone. Hermes kept the opening promise about growth and tried three ways of setting it on a light page. Warm Minimal used the rounded letters of Fraunces. Gallery set the same words in a finer serif and called the projects “Selected work”. Editorial Sunlight tried a taller, narrower headline. You can open all three drafts below.'],
      ['V7 gave the navigation motif a smaller role','In my next message I asked for warm paper, dark ink and a serif with character. A coin or an astrolabe could be a detail someone discovered along the way. Hermes built The Chart around that brief, with a small astrolabe mark, Source Serif 4 and notes in the margins explaining design choices.'],
      ['V8 · The proposal I brought back from ChatGPT','Later that evening I sent a zip of a proposal I called a good starting point. Its opening line was “A website should carry the work.” Beside it, a deep teal diagram traced a route from content through platform and measurement to improvement. A visitor could see what I meant by running a website before reading a single case study.',{src:'site-editions/v8-gpt-concept.jpg',alt:'GPT’s cream homepage with the word carry in teal italics and a dark teal route diagram alongside the headline.',caption:'Open GPT’s original proposal (v8)',href:'site-editions/v8-gpt-concept.html'}],
      ['V9 · What stayed when Hermes combined the two','Look at the opening again. The headline, the teal route diagram and the “See how I work” link all survived from GPT’s page. The letterforms came from The Chart. Scroll down and the difference gets easier to spot. Where GPT used client names, v9 describes the industry and the work. Turn on “Reasons” at the top to read why the author put each section there.',{src:'site-editions/v9-carries-the-work.jpg',alt:'The first v9 homepage retains the headline and route diagram and adds a Reasons control at the top.',caption:'Open the first v9 and try the Reasons button',href:'site-editions/v9-carries-the-work.html'}]
    ],
    detail:'The map beside the headline was still a diagram in v9. In the later night draft, a little boat under a star gave that idea of finding a direction a scene of its own.',
    sources:[['V4 · Warm Minimal','site-editions/v4-warm-minimal.html'],['V5 · Gallery','site-editions/v5-gallery.html'],['V6 · Editorial Sunlight','site-editions/v6-editorial-sunlight.html'],['V7 · The Chart','site-editions/v7-the-chart.html'],['Dated archive references','dice-origin.txt']],related:[['site-sailboat','Continue to the sailboat and its guiding star.'],['personal-site','Read the full account of the brief.']]
  },
  {
    id:'site-sailboat',trailFrom:'site-verdict',nextStop:'site-hermes',mapPoint:[0.79,0.30],mobilePoint:[0.73,0.55],mapLabel:'The sailboat',subject:'websites',kind:'Night homepage draft · November 6',
    title:'One boat under a much larger sky',summary:'I wanted the boat to feel almost absurdly small. If it filled the frame, what would be left of the sea? Here’s how it looked in the night draft on 6 November.',
    edition:['site-editions/v10-night-canon.jpg','The November night homepage with its headline, one small boat, and a star above the dark sea.','site-editions/v10-night-canon.html'],
    detail:'Here’s how I put it in Serbian. “sitni si u velikom strašnom moru ali hrabar jer imaš cilj”. The boat is small in a frightening sea, but having somewhere to go gives you courage. Petar took this image as the starting point for the next version. Look at the clouds above the sailboat, then follow them into his dotted sky.',
    sources:[['View the November 6 draft source','site-editions/v10-night-canon.html'],['Open the original sea image','../assets/cinematic-sea.png']],related:[['site-verdict','Trace the earlier designs that led to the night draft.']]
  },
  {
    id:'site-hermes',trailFrom:'site-sailboat',mapPoint:[0.88,0.57],mobilePoint:[0.27,0.70],mapLabel:'Hermes Agent',subject:'websites',kind:'Visual reference',
    title:'The dots in Hermes Agent',summary:'When Petar and I were working on the sailboat, he had an idea for how to draw a storm. Look at the little marks in these Hermes Agent illustrations.',
    sections:[hermesPortraitStudy,hermesBackdropStudy],
    detail:'Look for the same shift from dense marks to open paper in Petar’s version of the sea.',
    nextStop:'site-dotted-sailboat',
    sources:[['Read the archive note on the reference','dice-origin.txt']],related:[['site-sailboat','Revisit the original night scene.']]
  },
  {
    id:'site-dotted-sailboat',trailFrom:'site-hermes',mapPoint:[0.69,0.77],mobilePoint:[0.73,0.83],mapLabel:'The dotted sailboat',subject:'websites',kind:'Image study',
    title:'The dotted sailboat',summary:'Petar used the original night image to make the illustration that appears in the homepage’s Perspective section.',
    sections:[dottedSailboatStudy],detail:'Farther up the page, Petar used the same marks to draw a sky around the headline.',
    nextStop:'site-petar',
    sources:[['Open the original sea image','../assets/cinematic-sea.png']],related:[['site-hermes','Look again at the Hermes references.']]
  },
  {
    id:'site-petar',trailFrom:'site-dotted-sailboat',mapPoint:[0.34,0.90],mobilePoint:[0.29,0.93],mapLabel:'Petar’s design',subject:'websites',kind:'Editorial homepage · November 9',
    title:'Petar’s design',summary:'Blue dots and tiny crosses gather into clouds above “The work behind the website”. The star and Masefield’s line carry the idea of the night voyage into the finished opening.',
    sections:[petarSkyStudy],
    comparison:[nightSailboatStudy,hermesPortraitStudy,hermesBackdropStudy,dottedSailboatStudy,petarSkyStudy],
    detail:'Petar reworked the boat, starting from what the reader should notice first. Here, the clouds part around the headline and leave enough white space for the words to stand out. The November 9 editorial brief supplied the final headline, “The work behind the website”, and the introduction about the people and decisions behind a site.',
    sources:[['November 6 · Source of the sailboat draft','site-editions/v10-night-canon.html'],['November 9 · The editorial homepage as it shipped','../index.html']],related:[['dice-coin','See how the idea of choosing a course appears on the compass face of the coin.']]
  },
  {
    id:'four-brothers', mapPoint:[0.32, 0.46], mobilePoint:[0.24, 0.42], mapLabel:'Reviewing a draw', trailFrom:'dice',subject:'making',kind:'Review method',
    title:'How would four different reviewers test the same idea?',
    summary:'What if I had four brothers to show an idea to? One makes the case. One tries to take it apart. One checks the facts. The fourth has to tell me where that leaves us.',
    detail:'I called it Četiri brata. I want to put a D.I.C.E. result in front of all four. I still owe you that experiment.',
    sources:[['The project note on the four roles', null]],
    related:[['dice','Go back to the method whose results the four reviewers would examine.']]
  },
  {
    id:'kata-vera', mapPoint:[0.32,0.24], mapLabel:'Kata and Vera',subject:'making',kind:'Illustrated stories',
    title:'How did Kata and Vera come to share a story?',
    summary:'Kata met Mingo on a snowy hill. Vera and her giraffe followed a line of little moons to Mila the camel. Then the bell on the old windmill rang twice.',
    detail:'These two pictures came before “Zvono koje je zvonilo dvaput”, the book where their stories meet. I kept the early scenes alongside the finished books. There are five books in the collection.',
    sources:[['View a drawing from Kata’s bird story','kata-bird.jpg'],['View a drawing from Vera’s garden story','vera-garden.jpg']],
    related:[['atlas-drawings','Compare how the Atlas uses successive drawings to tell the history of a research question.']]
  },
  {
    id:'atlas-drawings', mapPoint:[0.66,0.7], mapLabel:'Drawing a research question', trailFrom:'kata-vera',subject:'making',kind:'Design study',
    title:'What makes a drawing in the Atlas grow?',
    summary:'Every time I learn something, I want to be able to draw a little more of this place.',
    detail:'There are three versions of the healthtech drawing. Compare them. If I can’t tell you what I found out between one drawing and the next, why am I adding another line?',
    sources:[['The original design study', null],['How the illustrated atlas began', null]],
    related:[['healthcare','Look at the three drawings side by side and see where the pharma question entered.'],['aeo','Open the dated drawings to see how individual documents added detail.']]
  },
  {
    id:'aeo', mapPoint:[0.69,0.71], mapLabel:'The contract lifecycle question',subject:'agents',kind:'Illustrated research archive',
    title:'AEO before I called it AEO',
    summary:'I asked about contract lifecycle management and got a competitor’s answer. I wanted to know if the AI had even seen ours. A hidden pricing table on another site gave me a clue in July 2023.',
    detail:'I kept going back to this. What can an AI actually read? Which version does it keep? Pick a year and you can follow the evidence I had at the time, including the holes in it.',
    sources:[['Explore the drawing by year','aeo.html#plate'],['Browse the ten source records','aeo.html#inventory'],['Read the Google fetch field study','aeo.html#field-study']],
    related:[['agent-interfaces','The next question goes from what a system can read on a website to what it can actually do there.'],['atlas-drawings','See the design decision behind the changing illustration.']]
  },
  {
    id:'banana-wars', mapPoint:[0.12, 0.65], mobilePoint:[0.25, 0.88], mapLabel:'Banana Wars', trailFrom:'trust',subject:'agents',kind:'Game experiment',
    title:'Banana Wars: what did the AI player actually do?',
    summary:'I wanted to know whether I could play through an agent. I took a small game, Banana Wars, and followed the journey from what I said to what the game recorded. I kept three matches.',
    detail:'The match records contain action identifiers, turn numbers and outcomes. A later draft used one of those matches alongside a D.I.C.E. draw to ask what another person could check afterward.',
    sources:[['The match record', null],['The comparison with the card draw', null]],
    related:[['trust','Read the draft that brought the two projects together.']]
  },
  {
  "id": "trust",
  "trailFrom": "dice-draw",
  "nextStop": "banana-wars",
  "mapPoint": [
    0.3,
    0.82
  ],
  "mobilePoint": [
    0.74,
    0.72
  ],
  "mapLabel": "7 · The written draft",
  "subject": "agents",
  "kind": "Archived writing draft · November 8",
  "title": "The text that came out of the experiment",
  "summary": "Metis, one of the AI agents I work with, saved this LinkedIn draft on 8 November 2026. Its opening challenges the question of trust, then brings a card draw and an AI game into the same argument. The draft is reproduced below as written.",
  "draft": [
    "Everyone asks how to trust AI agents. Wrong question.",
    "I run two systems that answered it without ever using the word \"trust.\"",
    "The first deals cards. Five words go in, a hash comes out, the hash picks the cards. Same words, same cards, forever, on any machine. Nobody interprets the input — the words are dissolved to pure entropy. You can audit any reading after the fact, down to the byte.",
    "The second is a artillery game where AI agents shoot each other. Sounds like a toy. It accidentally became a governance lab. Every move is an action ID tied to a version. An agent can't \"trust\" its shot landed — it re-observes the state, resubmits, and the server rejects stale claims. Trust isn't extended; it's continuously re-verified.",
    "Here's what happened when agents played it: one opponent agent lost 100-to-0. Then another. And another. Three different AI agents, same outcome, while log-following agents won every time.",
    "The pattern isn't intelligence. All of them are smart. The difference is what they did with uncertainty: the losers treated the interface as truth. The winners treated the log as truth and the interface as a rumor.",
    "That's the actual lesson for agents in production: don't ask whether an agent is trustworthy. Ask whether its world is auditable. Hashed inputs. Reproducible transitions. A trail that IS the product, not paperwork about the product.",
    "An agent you can't audit is not a colleague. It's a rumor with permissions."
  ],
  "sections": [
    [
      "Where the draw entered the writing",
      "The accompanying archive note explicitly connects intensity score 7 with the confrontational opening. It also says the five input words should shape the angle without appearing as imagery. None of the five words appears in the draft."
    ],
    [
      "What the draft still needs",
      "The game records show match outcomes. Establishing that following logs caused the wins would require a separate test. The draft’s claim that a draw is repeatable “forever, on any machine” also needs the engine version, deck order and normalization rules to remain fixed. Its claim about auditing a whole reading goes beyond reproducing the card selection. These are unresolved claims in the archived draft."
    ],
    [
      "Where Banana Wars joins the story",
      "The connection appears in this later piece of writing. It brings the independently developed game and D.I.C.E. together to ask what someone else can reconstruct from a record. Follow the next stop to the game note."
    ]
  ],
  "detail": "I’d also try asking a second person to reconstruct the result, then comparing what they can recover when logs are removed. That test remains a proposal.",
  "sources": [
    [
      "Read the archived draft as text",
      "records/deterministic-trust-draft.txt"
    ],
    [
      "Inspect the draw behind this example",
      "records/draw-config01.json"
    ]
  ],
  "related": [
    [
      "dice-draw",
      "Compare the draft with its recorded cards."
    ],
    [
      "four-brothers",
      "Explore a proposed method for reviewing what the experiment produces."
    ]
  ]
},
  {
    id:'agent-interfaces', mapPoint:[0.28,0.3], mapLabel:'An agent uses a site', trailFrom:'aeo',subject:'agents',kind:'Research question',
    title:'How can a person and an AI agent use the same website?',
    summary:'A person can see a control on a page. An agent needs to discover which action is available, what it requires and whether it worked.',
    detail:'The website research explores how a site might expose those actions. The game provides a smaller example to inspect today, because each turn has an explicit state and a recorded outcome.',
    sources:[['The webmcp website research', null]],
    related:[['banana-wars','Inspect an example where the available action and its result are both recorded.'],['aeo','Read the earlier question about how machines interpret website content.']]
  },
  {
  "id": "dice-seed",
  "trailFrom": "dice-coin",
  "nextStop": "dice-draw",
  "mapPoint": [
    0.8,
    0.49
  ],
  "mobilePoint": [
    0.75,
    0.4
  ],
  "mapLabel": "5 · Five words",
  "subject": "making",
  "kind": "Saved experiment · November 8",
  "title": "What happened when someone used the coin?",
  "summary": "On 8 November 2026, a saved D.I.C.E. experiment used five words to select cards. I kept that draw beside a draft about whether another person can check what an AI agent did.",
  "seed": [
    "ograda",
    "tutor",
    "cemer",
    "suncobran",
    "kikiriki"
  ],
  "sections": [
    [
      "A new task for the same method",
      "The image experiments asked how to escape a literal reading of a prompt. This later example puts the method to work on a piece of writing. The subject is already there: a repeatable D.I.C.E. draw and recorded Banana Wars matches. The experiment looks for an angle from which to write about them."
    ],
    [
      "The words choose the draw",
      "The saved record contains the normalized input shown above. D.I.C.E. converts that input to a hash, which fixes the card selection, their orientations and an intensity score. The meaning of each word plays no part in this selection. These are the words from the later writing example. The earlier wolf experiment used its own five-word input."
    ],
    [
      "A direction for the writing",
      "The saved intensity score is 7 on a scale from 0 to 9. The rules assign scores 7–9 to a full teardown of the premise. The accompanying note says this shaped the draft’s attack on the familiar question of whether AI can be trusted."
    ]
  ],
  "detail": "Continue to the three cards exactly as the experiment saved them.",
  "sources": [
    [
      "Open the saved three-card draw",
      "records/draw-config01.json"
    ],
    [
      "Open the saved four-card variation",
      "records/draw-config02.json"
    ]
  ],
  "related": [
    [
      "dice-coin",
      "Return to the object that brings the five words and a chosen direction together."
    ]
  ]
},
  {
  "id": "dice-draw",
  "trailFrom": "dice-seed",
  "nextStop": "trust",
  "mapPoint": [
    0.61,
    0.69
  ],
  "mobilePoint": [
    0.25,
    0.56
  ],
  "mapLabel": "6 · The cards",
  "subject": "making",
  "kind": "Recorded draw · November 8",
  "title": "Three cards give the question a different shape",
  "summary": "The saved three-card draw contains The Moon reversed, Six of Wands reversed and The Lovers upright, in that order. Below are the recorded meanings, followed by a present-day explanation of how those prompts can be read against the writing task.",
  "cards": [
    {
      "position": 1,
      "card": "XVIII The Moon",
      "orientation": "reversed",
      "raw_meaning": "deception — given or absorbed; fog weaponized against you"
    },
    {
      "position": 2,
      "card": "Six of Wands",
      "orientation": "reversed",
      "raw_meaning": "the return refused; generosity with strings"
    },
    {
      "position": 3,
      "card": "VI The Lovers",
      "orientation": "upright",
      "raw_meaning": "the crossroads; a values-revealing choice; true alignment"
    }
  ],
  "sections": [
    [
      "How to read this example",
      "The saved files contain the draw and the resulting draft. They also record the intensity score’s influence on the opening. The following reading of the individual cards is an editorial reconstruction. It explains a possible route between those two artifacts."
    ],
    [
      "The Moon · What can you actually see?",
      "The recorded meaning concerns deception and obscured information. Applied to the brief, it invites a question about evidence. When an agent reports that something happened, what lets another person check the report? The draft develops that concern through logs and repeatable results."
    ],
    [
      "Six of Wands · What counts as success?",
      "The reversed card unsettles a straightforward story of victory. Read against the game records, it prompts scrutiny of what a score establishes and how a win is explained. The draft moves from match outcomes toward a broader claim about agents. That step needs more support than a score alone provides."
    ],
    [
      "The Lovers · Which standard do you choose?",
      "The recorded meaning names a choice that reveals values. Here it can frame the choice of evaluation criteria. The draft asks the reader to judge an agent through evidence that can be examined afterward."
    ],
    [
      "The four-card variation",
      "A second saved run uses the same words and adds The Hanged Man reversed as its fourth card. Its recorded meaning concerns stagnation presented as sacrifice. The archive does not preserve a separate finished text for this variation. Both draw files are available below."
    ]
  ],
  "detail": "Now read the actual draft and compare its opening, argument and ending with the choices described here.",
  "sources": [
    [
      "Open the saved three-card draw",
      "records/draw-config01.json"
    ],
    [
      "Open the saved four-card variation",
      "records/draw-config02.json"
    ]
  ],
  "related": [
    [
      "dice-seed",
      "Revisit the five words and the intensity score."
    ]
  ]
},
{
  "id": "abm",
  "mapLabel": "1 · A hundred pages",
  "mapPoint": [
    0.18,
    0.13
  ],
  "mobilePoint": [
    0.23,
    0.08
  ],
  "title": "Would you forward a picture of your own logo?",
  "summary": "I can put your logo at the top of a landing page, write your company name underneath it and send you the link. I’m trying to imagine the email you’d write when you forwarded it to a colleague.",
  "sections": [
    [
      "“Look, it’s us.”",
      "There was an account-based marketing proposal I was thinking through on 12 November. As I understood it, we had a problem. With a long enough list of companies to go after, how on earth were we going to make enough content for all of them?"
    ],
    [
      "I wanted a look in the sent folder",
      "Give me half an hour with somebody in sales. Show me the last thing you sent a buyer who asked how this would work with their system. Was it a link? A screenshot? Did you end up drawing it for them?"
    ],
    [
      "Suppose we’ve drawn it three times",
      "I’d be inclined to spend the afternoon getting that drawing right. Then I’d want to see where it went. Did the person we sent it to pass it on to the engineer who’d have to make it work?"
    ]
  ],
  "detail": "That’s how I ended up picturing a hundred names down the left side of a screen. On Monday morning, one of them lights up.",
  "nextStop": "abm-assumption",
  "related": [
    [
      "website-purpose",
      "What should a visitor be able to decide after reading the page?"
    ]
  ],
  "subject": "websites",
  "kind": "ABM concept · 12 November",
  "sources": [
    [
      "My description of the proposal in the original conversation · 12 November 2026",
      "https://chatgpt.com/share/6af88bfd-b254-83ed-974c-014fcdaaf658"
    ]
  ]
},
{
  "id": "abm-assumption",
  "trailFrom": "abm",
  "nextStop": "abm-account",
  "mapLabel": "2 · Monday morning",
  "mapPoint": [
    0.51,
    0.1
  ],
  "mobilePoint": [
    0.73,
    0.17
  ],
  "title": "Company seven is back. Would you call?",
  "summary": "I’ve got the screen open in front of me, at least in my head. Number seven has been here twice. Go on then. What’s the first sentence out of my mouth?",
  "sections": [
    [
      "“I see you’ve been on our website.”",
      "Well, that’s a lovely way to start a conversation. And who exactly am I saying this to? There might be three hundred people working there."
    ],
    [
      "The bit I was enjoying",
      "“Tehnički deo je manje upitan,” I wrote. I was less worried about the technical part. I was already thinking about where I’d get the logo, how I’d match a company to a visit and what I’d send into Webflow."
    ],
    [
      "The bit I wanted to borrow",
      "I asked about other teams’ ABM playbooks. I wanted to sit beside someone who used one. Let me watch you open an account on Monday morning, read the history and decide you’re going to leave this one alone. What did you see?"
    ]
  ],
  "detail": "So let’s try it. Click on number seven.",
  "related": [
    [
      "abm",
      "Start with the hundred companies on the list."
    ]
  ],
  "subject": "websites",
  "kind": "ABM concept · 12 November",
  "sources": [
    [
      "Read the original conversation · 12 November 2026",
      "https://chatgpt.com/share/6af88bfd-b254-83ed-974c-014fcdaaf658"
    ]
  ]
},
{
  "id": "abm-account",
  "trailFrom": "abm-assumption",
  "nextStop": "abm-context",
  "mapLabel": "3 · Two people, one name",
  "mapPoint": [
    0.83,
    0.23
  ],
  "mobilePoint": [
    0.24,
    0.27
  ],
  "title": "One engineer or two readers?",
  "summary": "In the version I’d sketched out, I could click on a company and follow the visit from the first ad or search result to the last page. I liked the idea of watching it happen live.",
  "sections": [
    [
      "Play it through once",
      "On Friday an engineer opens a guide to connecting two systems. On Monday the same company turns up on the same page. I can practically see the engineer coming back to finish the job."
    ],
    [
      "Play it through again",
      "On Friday the engineer gets as far as the diagram, copies the link into an email and goes home. On Monday the person responsible for the budget opens it over breakfast. It’s the first time they’ve heard of us."
    ],
    [
      "Now look at the screen",
      "At company level I’ve got the same two lines in both versions. And I’ve been generous with myself. I still had to find out how quickly I could get a reliable company match in the first place."
    ]
  ],
  "detail": "There’s a third version. On Friday somebody on our side sent them the link. I’d like to read that email.",
  "related": [
    [
      "abm-assumption",
      "What decision is this screen supposed to help me make?"
    ]
  ],
  "subject": "websites",
  "kind": "ABM concept · 12 November",
  "sources": [
    [
      "Read the original conversation · 12 November 2026",
      "https://chatgpt.com/share/6af88bfd-b254-83ed-974c-014fcdaaf658"
    ]
  ]
},
{
  "id": "abm-context",
  "trailFrom": "abm-account",
  "nextStop": "abm-playbook",
  "mapLabel": "4 · The promise we made",
  "mapPoint": [
    0.52,
    0.34
  ],
  "mobilePoint": [
    0.73,
    0.36
  ],
  "title": "What did we promise on Friday?",
  "summary": "Let me give number seven a name. Northline Maintenance is a heating contractor I made up for the prototype. We sell scheduling software. They already have a dispatch system they’d quite like to keep.",
  "sections": [
    [
      "A line in the sales notes",
      "Imagine finding this beside the two visits. “They want to know whether the access note goes through to the technician’s phone. I’ll check with the team and call on Monday.”"
    ],
    [
      "Take the visits away",
      "Am I still going to call? Of course I am. I said I would. If I’m the person looking after Northline, the first person I need to speak to this morning is the one who knows how that connection works."
    ],
    [
      "Where I’d look",
      "I’d been thinking about Brandfetch for the logo, 6sense for a possible company match, Salesforce and Salesloft for the conversation. I even wondered about putting it all in Webflow. For now, I’d settle for seeing Friday’s promise and the name of the person who made it beside those two visits."
    ]
  ],
  "detail": "That leaves me with a question for the website. What’s so important about an access note?",
  "related": [
    [
      "abm-account",
      "See what I could piece together from the website alone."
    ]
  ],
  "subject": "websites",
  "kind": "ABM concept · 12 November",
  "sources": [
    [
      "Read the original conversation · 12 November 2026",
      "https://chatgpt.com/share/6af88bfd-b254-83ed-974c-014fcdaaf658"
    ]
  ]
},
{
  "id": "abm-playbook",
  "trailFrom": "abm-context",
  "mapLabel": "5 · The key to the roof",
  "mapPoint": [
    0.19,
    0.37
  ],
  "mobilePoint": [
    0.25,
    0.45
  ],
  "title": "The technician was right on time",
  "summary": "Two o’clock, Mill Lane offices. The van’s outside. The technician has the right part, the right tools and the whole afternoon to service a unit on the roof. The door to the roof is locked.",
  "sections": [
    [
      "Back at Northline",
      "Dispatch opens the original booking email. “Please come before noon. The caretaker has the only roof key.” Somebody copied the address into the job sheet. Somebody picked a free slot. By the time the technician rings the office, the caretaker’s been gone for two hours."
    ],
    [
      "Hang on. I know that job sheet.",
      "I’ve been designing one for sales. A company name and a couple of page views, beautifully laid out. Leave Friday’s promise buried in the customer record and I’ve done exactly what dispatch did to the technician."
    ],
    [
      "Give me another go at the booking",
      "Put the note about the key beside the appointment while the dispatcher can still move it. Ten o’clock is free. I’d like to show that little change to the person who runs Northline."
    ],
    [
      "14 November · Three ways in",
      "I’d been drawing a network of landing pages organised by industry, problem and solution. Now I had something worth putting on all three. I could write the Mill Lane job once and let three people find it for three quite different reasons."
    ]
  ],
  "detail": "Pick a seat at Northline. You’re covering a shift, working out why the van went back, or checking what the software can send.",
  "related": [
    [
      "website-purpose",
      "Write the brief for one of the three pages."
    ],
    [
      "quartermaster",
      "What happened in the hour the captain left out of the log?"
    ],
    [
      "abm",
      "Go back to the list of a hundred companies."
    ]
  ],
  "subject": "websites",
  "kind": "ABM playbook · 12–14 November",
  "sources": [
    [
      "Read the original conversation · 12 November 2026",
      "https://chatgpt.com/share/6af88bfd-b254-83ed-974c-014fcdaaf658"
    ],
    [
      "My notes on the three landing pages · 14 November 2026",
      null
    ]
  ],
  "nextStops": [
    "abm-vertical",
    "abm-pain",
    "abm-solution"
  ]
}
];


// The numbers follow the illustrated sailing chart. Old #map links open field notes.
const atlasTerritories = [
  {root:'market-shift', title:'Market signals', chapter:'#idea/healthcare?map=market-shift',
    question:'Can I spot a website brief before it goes out?', view:[16,16,14],
    description:'Sixty companies. Two industries. I thought one group would be much busier with their websites than the other. Then I counted.'},
  {root:'quartermaster', title:'The quartermaster', chapter:'#idea/quartermaster?map=quartermaster',
    question:'Who got the ship out of harbour?', view:[49,14,13],
    description:'The captain has an hour to catch the tide. Six casks of water are still on the quay. The quartermaster insists on letting one man sleep.'},
  {root:'kata-vera', title:'Kata & Vera', chapter:'guided-story.html#books',
    question:'Who’s waiting at the bridge?', view:[84,16,15],
    description:'I gave each of the girls her own story. The first time I sent them out together, I gave each of them half a map.'},
  {root:'aeo', title:'Early AEO', chapter:'guided-story.html#answers',
    question:'Why did AI pick our competitor?', view:[12,47,16],
    description:'I knew exactly where our answer was. Then Bard found a price on another site that I couldn’t even see. What could it see that I couldn’t?'},
  {root:'personal-site', title:'My website', chapter:'guided-story.html#website',
    question:'How did a coin turn into a website?', view:[86,46,16],
    description:'I hated all three homepages. The thing I wanted to keep was a little boat, almost lost in a storm.'},
  {root:'dice', title:'D.I.C.E.', chapter:'guided-story.html#wolf',
    question:'Can I get an AI to surprise me?', view:[26,77,19],
    description:'The wolf was right there on the roof. I could point to the words that put it there. So I ran the experiment again. Same prompt. Same five words.'},
  {root:'abm', title:'Inside ABM', chapter:'guided-story.html#visitor',
    question:'What happens when company seven comes back?', view:[77,79,17],
    description:'I thought I was working out how to build a hundred landing pages. Then a technician got to Mill Lane two hours after the caretaker had taken the key home.'}
];
