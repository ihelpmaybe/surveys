/**
 * AUTO-GENERATED from questions.json — do not hand-edit.
 * Regenerate: python _gen_apps_script.py
 * Form ID: 1XvgkO4r-L0ZKYWMgQQrNHG-2zRW9murTLX3Y5aQSfrs
 * Run: rebuildFormFromScratch_DANGEROUS
 */

function rebuildFormFromScratch_DANGEROUS() {
  const form = FormApp.openById("1XvgkO4r-L0ZKYWMgQQrNHG-2zRW9murTLX3Y5aQSfrs");
  const title = "PulseChain Network";
  const allowedTitles = [
    'PulseChain Ecosystem User Survey (2026)',
    'PulseChain Builder & Community Network',
    'PulseChain Builder Network',
    'PulseChain Network',
    title
  ];
  if (allowedTitles.indexOf(form.getTitle()) === -1) {
    throw new Error('Unexpected form title: ' + form.getTitle() + '. No changes made.');
  }
  if (form.getResponses().length > 0) {
    throw new Error('Form has responses. Export them before rebuild.');
  }
  const wasAccepting = form.isAcceptingResponses();
  if (wasAccepting) form.setAcceptingResponses(false);
  if (form.getResponses().length > 0) {
    if (wasAccepting) form.setAcceptingResponses(true);
    throw new Error('A response arrived before editing. Aborted.');
  }
  clearAllPageNavigation_(form);
  wipeAllItems_(form);
  buildCoordinationForm_(form);
  form.setTitle(title);
  form.setDescription("Answer what you want. More is better.\n\nEvery page: keep going, or submit what you have — early quit still counts.\n\nNo exact holdings, income, or net worth. Stay anonymous if you want.");
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(true);
  form.setPublishingSummary(false);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  form.setConfirmationMessage("Snapshot received — early quit counts. If you opted into contact/matching, organizers may reach you only as permitted. You can edit this response from the link on this page.");
  form.setAcceptingResponses(true);
  Logger.log('Published: ' + form.getPublishedUrl());
  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Items: ' + form.getItems().length);
}

function buildCoordinationForm_(form) {
  const header = (t, h) => form.addSectionHeaderItem().setTitle(t).setHelpText(h || '');
  const page = (t, h) => form.addPageBreakItem().setTitle(t).setHelpText(h || '');
  const short = (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false);
  const long = (t, h) => form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(false);
  const mc = (t, c) => form.addMultipleChoiceItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(false);
  const cb = (t, c, other) => form.addCheckboxItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(!!other);
  const scale = (t, low, high) => form.addScaleItem().setTitle(t).setBounds(1, 5).setLabels(low || '', high || '').setRequired(false);
  // Last item on each page (except final): Continue vs Submit — Forms only stores on Submit.
  const earlySubmit = () => {
    const item = form.addMultipleChoiceItem()
      .setTitle('Keep going, or submit what you have?')
      .setHelpText('Submit now = we keep everything on this response. Blank later pages are fine.')
      .setRequired(true)
      .showOtherOption(false);
    item.setChoices([
      item.createChoice('Keep going', FormApp.PageNavigationType.CONTINUE),
      item.createChoice('Submit what I have so far', FormApp.PageNavigationType.SUBMIT)
    ]);
  };

  header("0 · Reach & permissions (optional — stay anonymous)", "");
  short("X / Twitter handle", "");
  short("Telegram handle", "");
  short("Discord username", "");
  short("Email", "");
  mc("Join mailing list for opportunities, matches, and community intelligence?", ["Yes — add me", "No thanks"]);
  short("Other contact", "website, Signal, LinkedIn…");
  mc("Is it OK for Lena to contact you?", ["Yes — contact me", "No — do not contact me"]);
  mc("Is it OK for someone else in the community to contact you?", ["Yes", "No"]);
  mc("If contacting you, try which channel first?", ["X / Twitter", "Telegram", "Discord", "Email", "Other", "Don't contact me"]);
  mc("Participation level you want right now", ["Anonymous — opinions / wants only", "Basic — share selected info", "Reachable — OK for relevant communications", "Active — list skills, projects, needs", "Verified later — I can provide proof when asked", "Committed — actively deploying resources"]);
  mc("OK to use anonymized answers for research / product insight?", ["Yes", "Yes — but do not quote me publicly", "No"]);
  mc("How did you get this link?", ["X / Twitter", "Telegram", "Discord", "YouTube", "Friend / DM", "Community site", "Other"]);
  earlySubmit();

  page("1 · Demand — what is wanted (and how serious)", "");
  long("What's up, buttercup?", "Free dump — mood, vibe, whatever.");
  long("What are you good at?", "");
  mc("Networking for money, community, or both?", ["Mostly money / deals", "Mostly community building", "Both", "Neither / just exploring"]);
  long("What do you want to learn?", "");
  cb("Which of these are true for you right now?", ["I need someone to build something", "I have deployable capital but no viable idea", "I have a business / product and need customers", "I want to make money but don't know where to start", "I have an audience and nothing to monetize", "I have unused resources that could generate income", "I need a cofounder or core teammate", "I need collaborators / contributors", "I need mentorship", "I need customers / distribution", "I'm looking for a project to join", "None of these right now"], true);
  long("What do you wish someone would build?", "");
  mc("For your top want above, how strong is it?", ["I like the idea (weak)", "I want this product (moderate)", "I would pay real money (stronger)", "I will commit money/time if it gets built (strong)", "I have prepaid or am ready to prepay (validated)", "N/A"]);
  long("What would you pay for if it existed?", "");
  long("What's missing from PulseChain?", "");
  short("If you'd pay or commit capital: rough range (optional)", "e.g. $50, $500, $5k+ — deployable, not net worth.");
  long("Time or skills you'd commit if the right thing existed", "");
  long("What do you urgently NEED vs merely WANT? Separate them.", "");
  cb("Structured looking-for (check all)", ["Cofounder(s)", "Join a team / employment-style role", "Contributors for my project", "Customers / distribution / early users", "Investors / deployable capital (relationships, not amounts required)", "Mentorship (receive)", "Mentorship (give)", "Weekend / side project partners", "Professional introductions", "List an opportunity others can join", "Browsing only"], true);
  long("What do you explicitly NOT want?", "");
  earlySubmit();

  page("2 · Talent — who you are & proof you deliver", "");
  cb("Roles that describe you", ["Founder / entrepreneur", "Operator / builder", "Engineer / technical", "Researcher / scientist / analyst", "Designer / creative", "Sales / BD / partnerships", "Marketing / media / audience", "Finance / economics / accounting", "Legal / regulatory / IP", "Manufacturing / logistics / physical ops", "Community / education", "Student / learning", "Investor / allocator (role — not net worth)", "Exploring"], true);
  cb("Strongest expertise domains", ["Engineering, mathematics & scientific research", "Software / systems / infrastructure", "AI, automation & robotics", "Entrepreneurship & business operations", "Finance, economics & accounting", "Sales, negotiation & distribution", "Manufacturing, logistics & physical infrastructure", "Legal, regulatory & intellectual property", "Media, storytelling & audience building", "Product / UX / design", "Crypto / blockchain / DeFi (optional)", "Other"], true);
  mc("Experience in your strongest skill", ["Learning / beginner", "Can contribute with guidance", "Can work independently", "Advanced / professional", "Can lead / mentor"]);
  long("Most impressive thing you've built or accomplished", "");
  long("What have you built, shipped, led, or contributed to before?", "");
  long("What do people typically come to you for help with?", "");
  long("What could you build independently in 30 days?", "");
  mc("For your strongest skill: are you able AND willing to deploy it in a collaboration soon?", ["Able and willing now", "Able but not willing right now", "Willing but still building ability", "Neither right now"]);
  short("Portfolio / GitHub / site / public proof links", "");
  long("What can you offer others in this network right now?", "");
  long("What do you need most to move forward?", "");
  mc("Familiarity with PulseChain / HEX / PulseX", ["New / exploring", "Occasional user", "Regular participant", "Experienced contributor", "Building here", "Not involved — here for people / skills"]);
  earlySubmit();

  page("3 · Heartbeat — what is happening now", "");
  long("What are you currently working on?", "");
  long("What have you recently completed?", "");
  long("What are you planning to start next?", "");
  long("What are you considering but haven't started?", "");
  long("What are you struggling with right now?", "");
  long("What are you currently researching?", "");
  long("What are you excited about?", "");
  long("What are you concerned about?", "");
  long("What have you abandoned recently — and why?", "");
  long("What would you like to participate in?", "");
  long("What are you noticing that others aren't?", "");
  long("What do you want from the community right now?", "");
  long("What has changed for you recently?", "");
  mc("Hours you could put into something useful this month", ["None right now", "1–5 hours total", "A few hours per week", "5–10 hours per week", "10+ hours per week", "Full-time for the right thing", "Depends"]);
  mc("If the right match appeared, when could you start?", ["Immediately", "This week", "This month", "1–3 months", "Someday / not sure", "Not looking to start"]);
  earlySubmit();

  page("4 · Projects — treat as entities", "");
  mc("Do you have an active or planned project to list?", ["Yes — active", "Yes — planned", "Multiple", "No", "Prefer not"]);
  short("Project name / working title", "");
  long("Purpose — what problem, for whom?", "");
  mc("Stage", ["Idea", "Prototype", "Private beta", "Live", "Paused", "Abandoned", "N/A"]);
  long("Team members / roles filled", "");
  long("Resources the project already has", "");
  long("Missing resources / people / capabilities", "");
  long("Target customers", "");
  long("Current bottlenecks", "");
  long("Commercial objectives", "");
  long("Next milestones", "");
  long("Who should apply / what help do you want?", "");
  mc("Do you know others independently working on the same problem?", ["Yes", "No", "Unsure"]);
  earlySubmit();

  page("5 · Economic balance sheet — what you can deploy", "");
  header("Deployable resources", "");
  mc("Deployable capital for the right opportunity (not net worth)", ["None", "Sweat only", "Small (hundreds)", "Medium (low thousands)", "Meaningful (mid thousands+)", "Prefer not to say", "I allocate capital for others / as a role"]);
  mc("Under what conditions would you deploy capital?", ["Won't deploy", "Only with trusted team", "Only with clear ownership", "Only after seeing traction", "Open to early / experimental", "N/A"]);
  long("Distribution you control (channels, audiences, lists) — and whether it converts", "");
  mc("If you have an audience: followers vs real distribution power?", ["No audience", "Followers but weak conversion", "Can reliably drive attention / sales", "Have owned channels / lists that convert", "Prefer not to say"]);
  long("Existing businesses or products you run — and partnership surface", "");
  long("Underutilized assets (tools, IP, equipment, facilities, code, lists, licenses…)", "");
  long("Physical assets / geographic presence useful for ops", "");
  long("IP or knowledge assets that could be commercialized", "");
  long("Relationships / access you can open (intros) — who/what, not gossip", "");
  long("Important access OUTSIDE Pulse (industries, companies, investors, suppliers, markets)", "");
  cb("Recurring spend you influence (group buying / procurement potential)", ["Hosting / cloud", "Software tools", "Ads / distribution", "Professional services", "Manufacturing", "Insurance / legal", "Other", "None / prefer not"], true);
  long("Resources, tools, or infrastructure you could contribute to a team", "");
  earlySubmit();

  page("6 · Collaboration edges", "");
  cb("Collaboration types you're open to", ["Co-founding", "Joining a team", "Open-source", "Side projects / hackathons", "Professional / freelance", "Testing / feedback", "Mentoring / advising", "Learning together", "Partnerships / intros", "Casual networking"], true);
  cb("People / skills you want to connect with", ["Developers / protocol engineers", "Designers / product", "AI / automation", "Researchers / analysts", "Security / infra", "Founders / operators", "Marketing / growth / content", "Community builders", "Mentors / advisors", "Sales / distribution", "Legal / compliance", "Manufacturing / logistics", "Capital allocators", "Anyone complementary"], true);
  cb("Useful formats", ["Builder group chat", "Talent / project directory (opt-in)", "Matching / intros", "Build sessions / hackathons", "Workshops / mentorship", "Local meetups", "Mailing list digests", "None right now"], true);
  cb("How you prefer to work", ["Async / written first", "Voice / video", "Pairing / live builds", "Clear ownership + check-ins", "Tight daily collab", "Loose / when needed"], true);
  long("Dealbreakers for collaboration", "");
  mc("Warm intros OK if fit looks strong?", ["Yes — permission each time", "Yes — blanket OK for relevant fits", "Only if I opted into contact above", "No intros"]);
  long("What could you help another builder with right now?", "");
  long("What help/intros/resources would move your work forward?", "");
  mc("How would people who worked with you describe your reliability?", ["Unknown / unproven", "Usually deliver", "Consistently deliver", "Prefer references later", "N/A"]);
  earlySubmit();

  page("7 · Incentives & conditional intent (future graph)", "");
  cb("What primarily motivates you to collaborate?", ["Money / cash", "Ownership / equity", "Recognition", "Influence", "Intellectual stimulation", "Ideological alignment", "Independence", "Social belonging", "Access / network", "Personal ambition / shipping"], true);
  long("What would you build given sufficient resources?", "");
  long("What would you buy if it existed?", "");
  long("What would you fund under the right conditions?", "");
  long("What would make you change careers or focus?", "");
  long("What would cause you to enter (or go deeper into) Pulse?", "");
  long("What would cause you to leave or shrink Pulse involvement?", "");
  long("What are you waiting for before taking action?", "");
  long("Preferred deal structures (equity, cash, revenue share, volunteer…)", "");
  long("What would you work on if you had the right team?", "");
  long("What's preventing you from building that?", "");
  mc("Interest in commercially viable businesses?", ["Yes — revenue-oriented", "Open if fit is right", "Prefer non-commercial / open / research", "Not sure"]);
  earlySubmit();

  page("8 · Problems — the problem database", "");
  long("Biggest problem you're trying to solve right now", "");
  long("Biggest problem you see in the Pulse / builder community", "");
  long("A recurring problem you or others hit that could be a product/service", "");
  long("Biggest unsolved problem or missing product you see", "");
  long("What has already been tried on this problem — and why it failed?", "");
  long("Something you searched for / asked for and couldn't get", "");
  cb("Problem types you'd submit or help with", ["Technical", "Financial / capital", "Commercial / GTM", "Logistical / ops", "Personal productivity", "Community infrastructure", "Legal / compliance", "Other"], true);
  long("If you could assemble a small team tomorrow, what would you build?", "");
  long("Existing projects/tools you'd recommend or support", "");
  earlySubmit();

  page("9 · Skills detail (optional depth)", "");
  cb("Engineering / science", ["Software", "Smart contracts", "Distributed systems", "Data / analytics", "Math / stats", "Hardware", "Robotics", "Security / audit", "DevOps / cloud", "None"], true);
  cb("AI / automation", ["ML", "LLMs / agents", "Automation / scripting", "Robotics", "Evals", "None"], true);
  cb("Business / ops", ["GTM / company building", "Product", "Ops", "Recruiting", "Support", "None"], true);
  cb("Finance", ["Accounting", "Modeling", "Econ / markets", "Quant (no balances)", "Treasury ops", "None"], true);
  cb("Sales / distribution", ["Direct sales", "BD / partnerships", "Negotiation", "Channels", "Growth marketing", "None"], true);
  cb("Physical / logistics", ["Manufacturing", "Supply chain", "Facilities", "Trades", "Fulfillment", "None"], true);
  cb("Legal / IP", ["Contracts", "Compliance", "IP", "Entity knowledge", "None"], true);
  cb("Media / audience", ["Writing / docs", "Video / podcast", "Design / brand", "Community", "Social growth", "PR", "None"], true);
  long("Tools, languages, stacks (free text)", "");
  cb("Domains you'd contribute to", ["Wallets / UX", "HEX tools", "DEX / DeFi", "Bridges / infra", "Analytics", "Security", "AI / agents", "Dev tools", "Education", "Consumer / games", "Non-crypto businesses", "Physical products", "Open to anything"], true);
  earlySubmit();

  page("10 · Pulse context (optional color — not the monopoly)", "");
  mc("In-ecosystem identity", ["Mostly HEX", "Mostly PulseChain / PLS", "Mostly trading", "Equal HEX + Pulse", "Memecoins", "Builder", "Content / educator", "Watching", "Other"]);
  mc("When first involved with HEX/Pulse?", ["Very early HEX", "Pre-PulseChain", "Launch / sacrifice era", "2023", "2024", "2025", "2026", "Not involved yet"]);
  long("How did you first hear about HEX or PulseChain?", "");
  cb("Where you get Pulse/HEX info", ["RH streams", "X", "Telegram", "Discord", "YouTube", "Dashboards", "Friends", "Docs", "AI tools"], true);
  long("One Pulse/HEX product you'd snap into existence", "");
  long("Worst onboarding friction for you or someone else", "");
  long("What Pulse does better AND worse than other chains", "");
  long("Explain HEX to a sharp beginner in your own words", "");
  long("Optional: one-paragraph HEX or Pulse thesis (color)", "");
  long("Culture: what's toxic, underrated, should stop", "");
  earlySubmit();

  page("11 · Open dump & outcome hooks", "");
  long("What should we have asked but didn't?", "");
  long("Anything else — rant, idea, warning, win, links", "");
  long("If we only match you on ONE thing, what should it be?", "");
  long("One-sentence takeaway to remember from your answers", "");
  mc("If we make an intro, OK to ask later whether it led to anything?", ["Yes", "No"]);
  mc("OK to receive anonymized community intelligence (demand, projects, gaps) in exchange for updates?", ["Yes", "No"]);
  scale("How worthwhile so far?", "Waste", "Glad I did it");
  mc("OK to follow up about directory / matching experiments?", ["Yes", "No"]);

}

function clearAllPageNavigation_(form) {
  form.getItems().forEach(item => {
    const type = item.getType();
    try {
      if (type === FormApp.ItemType.MULTIPLE_CHOICE) {
        const mcItem = item.asMultipleChoiceItem();
        mcItem.setChoices(
          mcItem.getChoices().map(c => mcItem.createChoice(c.getValue(), FormApp.PageNavigationType.CONTINUE))
        );
      } else if (type === FormApp.ItemType.LIST) {
        const list = item.asListItem();
        list.setChoices(list.getChoices().map(c => list.createChoice(c.getValue(), FormApp.PageNavigationType.CONTINUE)));
      }
    } catch (e) {}
  });
}

function wipeAllItems_(form) {
  let guard = 0;
  while (form.getItems().length > 0 && guard < 5000) {
    form.deleteItem(0);
    guard++;
  }
  if (form.getItems().length > 0) {
    throw new Error('Could not wipe all items. Remaining: ' + form.getItems().length);
  }
}

