/**
 * AUTO-GENERATED — Network satellites (one Form per section).
 * Regenerate: python _gen_satellites.py
 * Run: createAllNetworkSatellites
 * Does NOT touch the big Network Form.
 */

function createAllNetworkSatellites() {
  const results = [];
  const builders = [
    () => buildSatellite_permission_(),
    () => buildSatellite_demand_(),
    () => buildSatellite_talent_(),
    () => buildSatellite_heartbeat_(),
    () => buildSatellite_projects_(),
    () => buildSatellite_balance_sheet_(),
    () => buildSatellite_collab_(),
    () => buildSatellite_incentives_(),
    () => buildSatellite_problems_(),
    () => buildSatellite_skills_detail_(),
    () => buildSatellite_pulse_color_(),
    () => buildSatellite_open_(),
  ];
  builders.forEach(fn => results.push(fn()));
  stitchSiblingLinks_(results);
  Logger.log(JSON.stringify(results, null, 2));
  return results;
}

function configureSatellite_(form, title, description) {
  form.setTitle(title);
  form.setDescription(description);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setPublishingSummary(false);
  form.setProgressBar(false);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage("Got it. Same handles across slices help us join your packets.");
  try { form.setRequireLogin(false); } catch (e) {}
}

function helpers_(form) {
  return {
    header: (t, h) => form.addSectionHeaderItem().setTitle(t).setHelpText(h || ''),
    short: (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false),
    long: (t, h) => form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(false),
    mc: (t, c) => form.addMultipleChoiceItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(false),
    cb: (t, c, other) => form.addCheckboxItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(!!other),
    scale: (t, low, high) => form.addScaleItem().setTitle(t).setBounds(1, 5).setLabels(low || '', high || '').setRequired(false),
  };
}

function addContactJoinKey_(H) {
  H.header('Reach (join key)', 'Same handles across forms = we can stitch you.');
  H.short("X / Twitter handle", "");
  H.short("Telegram handle", "");
  H.short("Discord username", "");
  H.short("Email", "");
  H.mc("Would you like to join the newsletter?", ["Yes", "No", "Maybe later"]);
  H.short("Other contact", "website, Signal, LinkedIn…");
}

/** @deprecated Newsletter lives next to Email in addContactJoinKey_. */
function addContactPermissionBottom_(H) {}

function buildSatellite_permission_() {
  const form = FormApp.create("PulseChain Network — Reach");
  configureSatellite_(form, "PulseChain Network — Reach", "Reach & permissions (optional — stay anonymous)\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  H.header("Reach & permissions (optional — stay anonymous)", '');
  H.short("X / Twitter handle", "");
  H.short("Telegram handle", "");
  H.short("Discord username", "");
  H.short("Email", "");
  H.mc("Join mailing list for opportunities, matches, and community intelligence?", ["Yes — add me", "No thanks"]);
  H.short("Other contact", "website, Signal, LinkedIn…");
  H.mc("Participation level you want right now", ["Anonymous — opinions / wants only", "Basic — share selected info", "Reachable — OK for relevant communications", "Active — list skills, projects, needs", "Verified later — I can provide proof when asked", "Committed — actively deploying resources"]);
  H.mc("OK to use anonymized answers for research / product insight?", ["Yes", "Yes — but do not quote me publicly", "No"]);
  H.mc("How did you get this link?", ["X / Twitter", "Telegram", "Discord", "YouTube", "Friend / DM", "Community site", "Other"]);
  H.header('Cohort (high-ROI)', '');
  H.cb('Where do you actually hang out for crypto / Pulse / HEX?', ['X', 'Telegram', 'Discord', 'YouTube', 'Discord voice', 'IRL', 'Forums'], true);
  H.mc('Favorite wallet to use day-to-day?', ['MetaMask', 'Rabby', 'Frame', 'Trust', 'Ledger', 'Trezor', 'Pulse-specific', 'Mobile browser', 'Other']);
  H.short('Why that wallet? (one line)', 'speed · safety · habit · features · friends');
  H.cb('Which chains or coins do you actively hold or use? (names only — no amounts)', ['HEX', 'PLS', 'PLSX', 'ETH', 'BTC', 'stables', 'Solana ecosystem', 'other L1/L2', 'mostly cash/fiat rails', 'prefer not to say'], true);
  H.mc('Are you the decision-maker for money moves in your household/entity?', ['Yes — I decide', 'Need someone else to say yes', 'Shared / depends', 'Prefer not to say']);
  addContactPermissionBottom_(H);
  return {
    id: "permission",
    short: "Reach",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_demand_() {
  const form = FormApp.create("PulseChain Network — Demand");
  configureSatellite_(form, "PulseChain Network — Demand", "Demand — what is wanted (and how serious)\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Demand — what is wanted (and how serious)", '');
  H.long("What's up, buttercup?", "Free dump — mood, vibe, whatever.");
  H.long("What are you good at?", "");
  H.mc("Networking for money, community, or both?", ["Mostly money / deals", "Mostly community building", "Both", "Neither / just exploring"]);
  H.long("What do you want to learn?", "");
  H.cb("Which of these are true for you right now?", ["I need someone to build something", "I have deployable capital but no viable idea", "I have a business / product and need customers", "I want to make money but don't know where to start", "I have an audience and nothing to monetize", "I have unused resources that could generate income", "I need a cofounder or core teammate", "I need collaborators / contributors", "I need mentorship", "I need customers / distribution", "I'm looking for a project to join", "None of these right now"], true);
  H.long("What do you wish someone would build?", "");
  H.mc("For your top want above, how strong is it?", ["I like the idea (weak)", "I want this product (moderate)", "I would pay real money (stronger)", "I will commit money/time if it gets built (strong)", "I have prepaid or am ready to prepay (validated)", "N/A"]);
  H.long("What would you pay for if it existed?", "");
  H.long("What's missing from PulseChain?", "");
  H.short("If you'd pay or commit capital: rough range (optional)", "e.g. $50, $500, $5k+ — deployable, not net worth.");
  H.long("Time or skills you'd commit if the right thing existed", "");
  H.long("What do you urgently NEED vs merely WANT? Separate them.", "");
  H.cb("Structured looking-for (check all)", ["Cofounder(s)", "Join a team / employment-style role", "Contributors for my project", "Customers / distribution / early users", "Investors / deployable capital (relationships, not amounts required)", "Mentorship (receive)", "Mentorship (give)", "Weekend / side project partners", "Professional introductions", "List an opportunity others can join", "Browsing only"], true);
  H.long("What do you explicitly NOT want?", "");
  H.header('Demand ROI (high-ROI)', '');
  H.cb('What kind of tools do you want to see on Pulse?', ['Wallet / portfolio', 'Swap / aggregator UX', 'Bridge / on-off ramp helpers', 'Tip / SuperChat / creator rails (Just the Tip)', 'Analytics / dashboards / AI analysis', 'Explorer helpers / tx explainers', 'NFT / mint / gallery tools', 'Education / class platforms', 'Referral / affiliate dashboards', 'Safety / scam checkers'], true);
  H.long('What do you already pay for regularly in crypto / Pulse / tools / education / community?', 'Names + rough monthly band OK — not net worth');
  H.long('Last time you paid for something that disappointed you — what was it, and why did it fail?', '');
  H.long('If you could only get ONE tool built this year for Pulse, what is it?', '');
  H.mc('Would you prepay, waitlist, or only buy after others use it first?', ['Prepay', 'Waitlist', 'Only after others use it', 'Not sure']);
  H.long('Who currently “owns” this problem badly (a person, a product, a void)?', '');
  H.long('Other coins/chains you use when Pulse cannot do the job yet — and what job that is', '');
  H.mc('Interested in a referral website / referring others?', ['Yes — refer others', 'Yes — want referrals to me', 'Both', 'Maybe', 'No']);
  addContactPermissionBottom_(H);
  return {
    id: "demand",
    short: "Demand",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_talent_() {
  const form = FormApp.create("PulseChain Network — Talent");
  configureSatellite_(form, "PulseChain Network — Talent", "Talent — who you are & proof you deliver\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Talent — who you are & proof you deliver", '');
  H.cb("Roles that describe you", ["Founder / entrepreneur", "Operator / builder", "Engineer / technical", "Researcher / scientist / analyst", "Designer / creative", "Sales / BD / partnerships", "Marketing / media / audience", "Finance / economics / accounting", "Legal / regulatory / IP", "Manufacturing / logistics / physical ops", "Community / education", "Student / learning", "Investor / allocator (role — not net worth)", "Exploring"], true);
  H.cb("Strongest expertise domains", ["Engineering, mathematics & scientific research", "Software / systems / infrastructure", "AI, automation & robotics", "Entrepreneurship & business operations", "Finance, economics & accounting", "Sales, negotiation & distribution", "Manufacturing, logistics & physical infrastructure", "Legal, regulatory & intellectual property", "Media, storytelling & audience building", "Product / UX / design", "Crypto / blockchain / DeFi (optional)", "Other"], true);
  H.mc("Experience in your strongest skill", ["Learning / beginner", "Can contribute with guidance", "Can work independently", "Advanced / professional", "Can lead / mentor"]);
  H.long("Most impressive thing you've built or accomplished", "");
  H.long("What have you built, shipped, led, or contributed to before?", "");
  H.long("What do people typically come to you for help with?", "");
  H.long("What could you build independently in 30 days?", "");
  H.mc("For your strongest skill: are you able AND willing to deploy it in a collaboration soon?", ["Able and willing now", "Able but not willing right now", "Willing but still building ability", "Neither right now"]);
  H.short("Portfolio / GitHub / site / public proof links", "");
  H.long("What can you offer others in this network right now?", "");
  H.long("What do you need most to move forward?", "");
  H.mc("Familiarity with PulseChain / HEX / PulseX", ["New / exploring", "Occasional user", "Regular participant", "Experienced contributor", "Building here", "Not involved — here for people / skills"]);
  H.header('Talent ROI (high-ROI)', '');
  H.long('Favorite wallet / signing setup for real work (dev or power user)? Why?', '');
  H.long('Stack you ship with fastest (languages, frameworks, chains, tools)', 'Short free text');
  H.long('Have you shipped anything that made money (or saved money) for someone else? What?', '');
  H.mc('Hours/week you could put on a paid or equity collab in the next 30 days', ['0', '1–5', '5–10', '10–20', '20+', 'Depends', 'Prefer not']);
  H.cb('Deal shapes you will take', ['Cash', 'Equity', 'Revenue share', 'Tokens', 'Volunteer', 'Intro-only'], true);
  H.cb('Coins/chains you actually build on or hold as a builder (names only)', ['Pulse / HEX', 'ETH', 'BTC', 'Solana', 'Other L1/L2', 'Mostly off-chain', 'Prefer not'], true);
  addContactPermissionBottom_(H);
  return {
    id: "talent",
    short: "Talent",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_heartbeat_() {
  const form = FormApp.create("PulseChain Network — Heartbeat");
  configureSatellite_(form, "PulseChain Network — Heartbeat", "Heartbeat — what is happening now\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Heartbeat — what is happening now", '');
  H.long("What are you currently working on?", "");
  H.long("What have you recently completed?", "");
  H.long("What are you planning to start next?", "");
  H.long("What are you considering but haven't started?", "");
  H.long("What are you struggling with right now?", "");
  H.long("What are you currently researching?", "");
  H.long("What are you excited about?", "");
  H.long("What are you concerned about?", "");
  H.long("What have you abandoned recently — and why?", "");
  H.long("What would you like to participate in?", "");
  H.long("What are you noticing that others aren't?", "");
  H.long("What do you want from the community right now?", "");
  H.long("What has changed for you recently?", "");
  H.mc("Hours you could put into something useful this month", ["None right now", "1–5 hours total", "A few hours per week", "5–10 hours per week", "10+ hours per week", "Full-time for the right thing", "Depends"]);
  H.mc("If the right match appeared, when could you start?", ["Immediately", "This week", "This month", "1–3 months", "Someday / not sure", "Not looking to start"]);
  H.header('Heartbeat ROI (high-ROI)', '');
  H.mc('This month, where is most of your crypto attention?', ['Pulse / HEX', 'ETH', 'BTC', 'Solana', 'Other', 'Mostly off-chain']);
  H.cb('Did you buy, sell, stake, or bridge anything meaningful recently? (no amounts)', ['Buy', 'Sell', 'Stake', 'Bridge', 'None', 'Prefer not'], false);
  H.short('Wallet you opened most this week?', '');
  H.long('What almost made you quit or go quiet lately?', '');
  H.long('What would make you go loud again (product, person, price, clarity)?', '');
  H.long('One rumor or narrative people believe that you think is wrong right now', '');
  addContactPermissionBottom_(H);
  return {
    id: "heartbeat",
    short: "Heartbeat",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_projects_() {
  const form = FormApp.create("PulseChain Network — Projects");
  configureSatellite_(form, "PulseChain Network — Projects", "Projects — treat as entities\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Projects — treat as entities", '');
  H.mc("Do you have an active or planned project to list?", ["Yes — active", "Yes — planned", "Multiple", "No", "Prefer not"]);
  H.short("Project name / working title", "");
  H.long("Purpose — what problem, for whom?", "");
  H.mc("Stage", ["Idea", "Prototype", "Private beta", "Live", "Paused", "Abandoned", "N/A"]);
  H.long("Team members / roles filled", "");
  H.long("Resources the project already has", "");
  H.long("Missing resources / people / capabilities", "");
  H.long("Target customers", "");
  H.long("Current bottlenecks", "");
  H.long("Commercial objectives", "");
  H.long("Next milestones", "");
  H.long("Who should apply / what help do you want?", "");
  H.mc("Do you know others independently working on the same problem?", ["Yes", "No", "Unsure"]);
  H.header('Projects ROI (high-ROI)', '');
  H.mc('Do you have paying users, waitlist, or neither?', ['Paying users', 'Waitlist only', 'Neither', 'Prefer not', 'N/A — no project']);
  H.long('Chain / wallet assumptions (where it lives; what wallets you support or refuse)', '');
  H.long('What coins or assets does the user need to hold or use for this to matter?', 'Names only');
  H.mc('Revenue so far', ['None', 'Pre-revenue but committed capital', 'Revenue (band OK in other answers)', 'Prefer not to say', 'N/A']);
  H.long('Biggest competitor or substitute people use instead (including “do nothing”)', '');
  H.long('If you vanished for 90 days, does this project keep moving? Who runs it?', '');
  addContactPermissionBottom_(H);
  return {
    id: "projects",
    short: "Projects",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_balance_sheet_() {
  const form = FormApp.create("PulseChain Network — Balance sheet");
  configureSatellite_(form, "PulseChain Network — Balance sheet", "Economic balance sheet — what you can deploy\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Economic balance sheet — what you can deploy", '');
  H.header("Deployable resources", "");
  H.mc("Deployable capital for the right opportunity (not net worth)", ["None", "Sweat only", "Small (hundreds)", "Medium (low thousands)", "Meaningful (mid thousands+)", "Prefer not to say", "I allocate capital for others / as a role"]);
  H.mc("Under what conditions would you deploy capital?", ["Won't deploy", "Only with trusted team", "Only with clear ownership", "Only after seeing traction", "Open to early / experimental", "N/A"]);
  H.long("Distribution you control (channels, audiences, lists) — and whether it converts", "");
  H.mc("If you have an audience: followers vs real distribution power?", ["No audience", "Followers but weak conversion", "Can reliably drive attention / sales", "Have owned channels / lists that convert", "Prefer not to say"]);
  H.long("Existing businesses or products you run — and partnership surface", "");
  H.long("Underutilized assets (tools, IP, equipment, facilities, code, lists, licenses…)", "");
  H.long("Physical assets / geographic presence useful for ops", "");
  H.long("IP or knowledge assets that could be commercialized", "");
  H.long("Relationships / access you can open (intros) — who/what, not gossip", "");
  H.long("Important access OUTSIDE Pulse (industries, companies, investors, suppliers, markets)", "");
  H.cb("Recurring spend you influence (group buying / procurement potential)", ["Hosting / cloud", "Software tools", "Ads / distribution", "Professional services", "Manufacturing", "Insurance / legal", "Other", "None / prefer not"], true);
  H.long("Resources, tools, or infrastructure you could contribute to a team", "");
  addContactPermissionBottom_(H);
  return {
    id: "balance_sheet",
    short: "Balance sheet",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_collab_() {
  const form = FormApp.create("PulseChain Network — Collaboration");
  configureSatellite_(form, "PulseChain Network — Collaboration", "Collaboration edges\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Collaboration edges", '');
  H.cb("Collaboration types you're open to", ["Co-founding", "Joining a team", "Open-source", "Side projects / hackathons", "Professional / freelance", "Testing / feedback", "Mentoring / advising", "Learning together", "Partnerships / intros", "Casual networking"], true);
  H.cb("People / skills you want to connect with", ["Developers / protocol engineers", "Designers / product", "AI / automation", "Researchers / analysts", "Security / infra", "Founders / operators", "Marketing / growth / content", "Community builders", "Mentors / advisors", "Sales / distribution", "Legal / compliance", "Manufacturing / logistics", "Capital allocators", "Anyone complementary"], true);
  H.cb("Useful formats", ["Builder group chat", "Talent / project directory (opt-in)", "Matching / intros", "Build sessions / hackathons", "Workshops / mentorship", "Local meetups", "Mailing list digests", "None right now"], true);
  H.cb("How you prefer to work", ["Async / written first", "Voice / video", "Pairing / live builds", "Clear ownership + check-ins", "Tight daily collab", "Loose / when needed"], true);
  H.long("Dealbreakers for collaboration", "");
  H.mc("Warm intros OK if fit looks strong?", ["Yes — permission each time", "Yes — blanket OK for relevant fits", "Only if I opted into contact above", "No intros"]);
  H.long("What could you help another builder with right now?", "");
  H.long("What help/intros/resources would move your work forward?", "");
  H.mc("How would people who worked with you describe your reliability?", ["Unknown / unproven", "Usually deliver", "Consistently deliver", "Prefer references later", "N/A"]);
  addContactPermissionBottom_(H);
  return {
    id: "collab",
    short: "Collaboration",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_incentives_() {
  const form = FormApp.create("PulseChain Network — Incentives");
  configureSatellite_(form, "PulseChain Network — Incentives", "Incentives & conditional intent (future graph)\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Incentives & conditional intent (future graph)", '');
  H.cb("What primarily motivates you to collaborate?", ["Money / cash", "Ownership / equity", "Recognition", "Influence", "Intellectual stimulation", "Ideological alignment", "Independence", "Social belonging", "Access / network", "Personal ambition / shipping"], true);
  H.long("What would you build given sufficient resources?", "");
  H.long("What would you buy if it existed?", "");
  H.long("What would you fund under the right conditions?", "");
  H.long("What would make you change careers or focus?", "");
  H.long("What would cause you to enter (or go deeper into) Pulse?", "");
  H.long("What would cause you to leave or shrink Pulse involvement?", "");
  H.long("What are you waiting for before taking action?", "");
  H.long("Preferred deal structures (equity, cash, revenue share, volunteer…)", "");
  H.long("What would you work on if you had the right team?", "");
  H.long("What's preventing you from building that?", "");
  H.mc("Interest in commercially viable businesses?", ["Yes — revenue-oriented", "Open if fit is right", "Prefer non-commercial / open / research", "Not sure"]);
  addContactPermissionBottom_(H);
  return {
    id: "incentives",
    short: "Incentives",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_problems_() {
  const form = FormApp.create("PulseChain Network — Problems");
  configureSatellite_(form, "PulseChain Network — Problems", "Problems — the problem database\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Problems — the problem database", '');
  H.long("Biggest problem you're trying to solve right now", "");
  H.long("Biggest problem you see in the Pulse / builder community", "");
  H.long("A recurring problem you or others hit that could be a product/service", "");
  H.long("Biggest unsolved problem or missing product you see", "");
  H.long("What has already been tried on this problem — and why it failed?", "");
  H.long("Something you searched for / asked for and couldn't get", "");
  H.cb("Problem types you'd submit or help with", ["Technical", "Financial / capital", "Commercial / GTM", "Logistical / ops", "Personal productivity", "Community infrastructure", "Legal / compliance", "Other"], true);
  H.long("If you could assemble a small team tomorrow, what would you build?", "");
  H.long("Existing projects/tools you'd recommend or support", "");
  addContactPermissionBottom_(H);
  return {
    id: "problems",
    short: "Problems",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_skills_detail_() {
  const form = FormApp.create("PulseChain Network — Skills detail");
  configureSatellite_(form, "PulseChain Network — Skills detail", "Skills detail (optional depth)\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Skills detail (optional depth)", '');
  H.cb("Engineering / science", ["Software", "Smart contracts", "Distributed systems", "Data / analytics", "Math / stats", "Hardware", "Robotics", "Security / audit", "DevOps / cloud", "None"], true);
  H.cb("AI / automation", ["ML", "LLMs / agents", "Automation / scripting", "Robotics", "Evals", "None"], true);
  H.cb("Business / ops", ["GTM / company building", "Product", "Ops", "Recruiting", "Support", "None"], true);
  H.cb("Finance", ["Accounting", "Modeling", "Econ / markets", "Quant (no balances)", "Treasury ops", "None"], true);
  H.cb("Sales / distribution", ["Direct sales", "BD / partnerships", "Negotiation", "Channels", "Growth marketing", "None"], true);
  H.cb("Physical / logistics", ["Manufacturing", "Supply chain", "Facilities", "Trades", "Fulfillment", "None"], true);
  H.cb("Legal / IP", ["Contracts", "Compliance", "IP", "Entity knowledge", "None"], true);
  H.cb("Media / audience", ["Writing / docs", "Video / podcast", "Design / brand", "Community", "Social growth", "PR", "None"], true);
  H.long("Tools, languages, stacks (free text)", "");
  H.cb("Domains you'd contribute to", ["Wallets / UX", "HEX tools", "DEX / DeFi", "Bridges / infra", "Analytics", "Security", "AI / agents", "Dev tools", "Education", "Consumer / games", "Non-crypto businesses", "Physical products", "Open to anything"], true);
  addContactPermissionBottom_(H);
  return {
    id: "skills_detail",
    short: "Skills detail",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_pulse_color_() {
  const form = FormApp.create("PulseChain Network — Pulse color");
  configureSatellite_(form, "PulseChain Network — Pulse color", "Pulse context (optional color — not the monopoly)\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Pulse context (optional color — not the monopoly)", '');
  H.mc("In-ecosystem identity", ["Mostly HEX", "Mostly PulseChain / PLS", "Mostly trading", "Equal HEX + Pulse", "Memecoins", "Builder", "Content / educator", "Watching", "Other"]);
  H.mc("When first involved with HEX/Pulse?", ["Very early HEX", "Pre-PulseChain", "Launch / sacrifice era", "2023", "2024", "2025", "2026", "Not involved yet"]);
  H.long("How did you first hear about HEX or PulseChain?", "");
  H.cb("Where you get Pulse/HEX info", ["RH streams", "X", "Telegram", "Discord", "YouTube", "Dashboards", "Friends", "Docs", "AI tools"], true);
  H.long("One Pulse/HEX product you'd snap into existence", "");
  H.long("Worst onboarding friction for you or someone else", "");
  H.long("What Pulse does better AND worse than other chains", "");
  H.long("Explain HEX to a sharp beginner in your own words", "");
  H.long("Optional: one-paragraph HEX or Pulse thesis (color)", "");
  H.long("Culture: what's toxic, underrated, should stop", "");
  addContactPermissionBottom_(H);
  return {
    id: "pulse_color",
    short: "Pulse color",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function buildSatellite_open_() {
  const form = FormApp.create("PulseChain Network — Open dump");
  configureSatellite_(form, "PulseChain Network — Open dump", "Open dump & outcome hooks\n\nOne slice of PulseChain Network. Answer what you want.\nUse the same contact handles across slices so we can join your packets.\nNo seed phrases, private keys, or exact balances.");
  const H = helpers_(form);
  addContactJoinKey_(H);
  H.header("Open dump & outcome hooks", '');
  H.long("What should we have asked but didn't?", "");
  H.long("Anything else — rant, idea, warning, win, links", "");
  H.long("If we only match you on ONE thing, what should it be?", "");
  H.long("One-sentence takeaway to remember from your answers", "");
  H.mc("If we make an intro, OK to ask later whether it led to anything?", ["Yes", "No"]);
  H.mc("OK to receive anonymized community intelligence (demand, projects, gaps) in exchange for updates?", ["Yes", "No"]);
  H.scale("How worthwhile so far?", "Waste", "Glad I did it");
  H.mc("OK to follow up about directory / matching experiments?", ["Yes", "No"]);
  addContactPermissionBottom_(H);
  return {
    id: "open",
    short: "Open dump",
    formId: form.getId(),
    published: form.getPublishedUrl(),
    edit: form.getEditUrl()
  };
}

function stitchSiblingLinks_(results) {
  const lines = results.map(r => r.short + ': ' + r.published);
  const block = '\n\nOther slices:\n' + lines.join('\n');
  results.forEach(r => {
    const form = FormApp.openById(r.formId);
    const desc = form.getDescription() || '';
    if (desc.indexOf('Other slices:') === -1) {
      form.setDescription(desc + block);
    }
  });
}

