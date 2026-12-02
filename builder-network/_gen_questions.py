# Generate questions.json — coordination-layer intake (local only).
# Taxonomy tags: node|edge|intent|heartbeat|demand|commitment|proof|permission|context|outcome|color
import json
from pathlib import Path


def H(title, help=""):
    return {"type": "header", "title": title, "help": help}


def Q(kind, id, title, *, choices=None, help="", other=False, tags=None, low="", high=""):
    item = {
        "id": id,
        "type": kind,
        "title": title,
        "help": help,
        "required": False,
        "tags": tags or [],
    }
    if kind in ("mc", "cb") and choices is not None:
        item["choices"] = choices
    if kind == "cb":
        item["other"] = other
    if kind == "scale":
        item["min"] = 1
        item["max"] = 5
        item["low"] = low
        item["high"] = high
    return item


def S(id, title, **k):
    return Q("short", id, title, **k)


def L(id, title, **k):
    return Q("long", id, title, **k)


def MC(id, title, choices, **k):
    return Q("mc", id, title, choices=choices, **k)


def CB(id, title, choices, **k):
    return Q("cb", id, title, choices=choices, other=k.pop("other", True), **k)


def SC(id, title, low, high, **k):
    return Q("scale", id, title, low=low, high=high, **k)


YES_NO = ["Yes", "No", "Unsure"]
sections = []

# ── 0 PERMISSION / CONTACT (activation) ─────────────────────────────────────
sections.append(
    {
        "id": "permission",
        "title": "0 · Reach & permissions (optional — stay anonymous)",
        "help": "",
        "optional": True,
        "priority": "activation",
        "items": [
            # Social-first (handles = identity). Alias dropped — handles cover it.
            S("x", "X / Twitter handle", tags=["permission"]),
            S("telegram", "Telegram handle", tags=["permission"]),
            S("discord", "Discord username", tags=["permission"]),
            S("email", "Email", tags=["permission"]),
            MC(
                "mailing_list",
                "Join mailing list for opportunities, matches, and community intelligence?",
                ["Yes — add me", "No thanks"],
                tags=["permission", "distribution"],
            ),
            S("other_contact", "Other contact", help="website, Signal, LinkedIn…", tags=["permission"]),
            MC(
                "ok_lena_contact",
                "Is it OK for Lena to contact you?",
                ["Yes — contact me", "No — do not contact me"],
                tags=["permission", "activation"],
            ),
            MC(
                "ok_community_contact",
                "Is it OK for someone else in the community to contact you?",
                ["Yes", "No"],
                tags=["permission", "activation"],
            ),
            MC(
                "preferred_channel",
                "If contacting you, try which channel first?",
                ["X / Twitter", "Telegram", "Discord", "Email", "Other", "Don't contact me"],
                tags=["permission"],
            ),
            MC(
                "visibility_level",
                "Participation level you want right now",
                [
                    "Anonymous — opinions / wants only",
                    "Basic — share selected info",
                    "Reachable — OK for relevant communications",
                    "Active — list skills, projects, needs",
                    "Verified later — I can provide proof when asked",
                    "Committed — actively deploying resources",
                ],
                tags=["permission", "node"],
            ),
            MC(
                "consent_research",
                "OK to use anonymized answers for research / product insight?",
                ["Yes", "Yes — but do not quote me publicly", "No"],
                tags=["permission"],
            ),
            MC(
                "how_found",
                "How did you get this link?",
                ["X / Twitter", "Telegram", "Discord", "YouTube", "Friend / DM", "Community site", "Other"],
                tags=["context"],
            ),
        ],
    }
)

# ── 1 HEARTBEAT (dynamic) ───────────────────────────────────────────────────
sections.append(
    {
        "id": "heartbeat",
        "title": "1 · Heartbeat — what is happening now",
        "help": "Dynamic graph. Highest matching value. Come back via heartbeat when reality changes.",
        "optional": True,
        "priority": "heartbeat",
        "items": [
            L("working_on", "What are you currently working on?", tags=["heartbeat", "node"]),
            L("recently_completed", "What have you recently completed?", tags=["heartbeat", "proof"]),
            L("planning_to_start", "What are you planning to start next?", tags=["heartbeat", "intent"]),
            L("considering", "What are you considering but haven't started?", tags=["intent", "heartbeat"]),
            L("struggling_with", "What are you struggling with right now?", tags=["demand", "heartbeat"]),
            L("researching", "What are you currently researching?", tags=["heartbeat", "intent"]),
            L("excited_about", "What are you excited about?", tags=["heartbeat", "context"]),
            L("concerned_about", "What are you concerned about?", tags=["heartbeat", "context"]),
            L("abandoned", "What have you abandoned recently — and why?", tags=["heartbeat", "context"]),
            L("want_to_participate", "What would you like to participate in?", tags=["demand", "edge"]),
            L("noticing", "What are you noticing that others aren't?", tags=["context", "intent"]),
            L("want_from_community", "What do you want from the community right now?", tags=["demand"]),
            L("what_changed", "What has changed for you recently?", tags=["heartbeat"]),
            MC(
                "availability_now",
                "Hours you could put into something useful this month",
                [
                    "None right now",
                    "1–5 hours total",
                    "A few hours per week",
                    "5–10 hours per week",
                    "10+ hours per week",
                    "Full-time for the right thing",
                    "Depends",
                ],
                tags=["intent", "commitment", "heartbeat"],
            ),
            MC(
                "start_timing",
                "If the right match appeared, when could you start?",
                ["Immediately", "This week", "This month", "1–3 months", "Someday / not sure", "Not looking to start"],
                tags=["intent", "commitment"],
            ),
        ],
    }
)

# ── 2 DEMAND / COMMITMENT ───────────────────────────────────────────────────
sections.append(
    {
        "id": "demand",
        "title": "2 · Demand — what is wanted (and how serious)",
        "help": "",
        "optional": True,
        "priority": "demand",
        "items": [
            # Soft openers (user voice) — then structured demand
            L("whats_up", "What's up, buttercup?", help="Free dump — mood, vibe, whatever.", tags=["demand", "context"]),
            L("good_at", "What are you good at?", tags=["demand", "node", "proof"]),
            MC(
                "network_motive",
                "Networking for money, community, or both?",
                [
                    "Mostly money / deals",
                    "Mostly community building",
                    "Both",
                    "Neither / just exploring",
                ],
                tags=["demand", "intent"],
            ),
            L("want_to_learn", "What do you want to learn?", tags=["demand", "intent"]),
            CB(
                "open_requests",
                "Which of these are true for you right now?",
                [
                    "I need someone to build something",
                    "I have deployable capital but no viable idea",
                    "I have a business / product and need customers",
                    "I want to make money but don't know where to start",
                    "I have an audience and nothing to monetize",
                    "I have unused resources that could generate income",
                    "I need a cofounder or core teammate",
                    "I need collaborators / contributors",
                    "I need mentorship",
                    "I need customers / distribution",
                    "I'm looking for a project to join",
                    "None of these right now",
                ],
                tags=["demand", "intent", "edge"],
            ),
            L("wish_someone_built", "What do you wish someone would build?", tags=["demand"]),
            MC(
                "demand_strength",
                "For your top want above, how strong is it?",
                [
                    "I like the idea (weak)",
                    "I want this product (moderate)",
                    "I would pay real money (stronger)",
                    "I will commit money/time if it gets built (strong)",
                    "I have prepaid or am ready to prepay (validated)",
                    "N/A",
                ],
                tags=["commitment", "demand"],
            ),
            L("would_pay_for", "What would you pay for if it existed?", tags=["demand", "commitment"]),
            L("missing_from_pulse", "What's missing from PulseChain?", tags=["demand", "context"]),
            S(
                "commit_amount_range",
                "If you'd pay or commit capital: rough range (optional)",
                help="e.g. $50, $500, $5k+ — deployable, not net worth.",
                tags=["commitment"],
            ),
            L("commit_time_skills", "Time or skills you'd commit if the right thing existed", tags=["commitment"]),
            L("need_vs_want", "What do you urgently NEED vs merely WANT? Separate them.", tags=["demand"]),
            CB(
                "looking_for_structured",
                "Structured looking-for (check all)",
                [
                    "Cofounder(s)",
                    "Join a team / employment-style role",
                    "Contributors for my project",
                    "Customers / distribution / early users",
                    "Investors / deployable capital (relationships, not amounts required)",
                    "Mentorship (receive)",
                    "Mentorship (give)",
                    "Weekend / side project partners",
                    "Professional introductions",
                    "List an opportunity others can join",
                    "Browsing only",
                ],
                tags=["edge", "intent", "demand"],
            ),
            L("negative_preferences", "What do you explicitly NOT want?", tags=["intent", "edge"]),
        ],
    }
)

# ── 3 TALENT / PROOF ────────────────────────────────────────────────────────
sections.append(
    {
        "id": "talent",
        "title": "3 · Talent — who you are & proof you deliver",
        "help": "Ability ≠ willingness. Skill ≠ demonstrated competence. Capture both.",
        "optional": True,
        "priority": "matching",
        "items": [
            CB(
                "roles",
                "Roles that describe you",
                [
                    "Founder / entrepreneur",
                    "Operator / builder",
                    "Engineer / technical",
                    "Researcher / scientist / analyst",
                    "Designer / creative",
                    "Sales / BD / partnerships",
                    "Marketing / media / audience",
                    "Finance / economics / accounting",
                    "Legal / regulatory / IP",
                    "Manufacturing / logistics / physical ops",
                    "Community / education",
                    "Student / learning",
                    "Investor / allocator (role — not net worth)",
                    "Exploring",
                ],
                tags=["node"],
            ),
            CB(
                "expertise",
                "Strongest expertise domains",
                [
                    "Engineering, mathematics & scientific research",
                    "Software / systems / infrastructure",
                    "AI, automation & robotics",
                    "Entrepreneurship & business operations",
                    "Finance, economics & accounting",
                    "Sales, negotiation & distribution",
                    "Manufacturing, logistics & physical infrastructure",
                    "Legal, regulatory & intellectual property",
                    "Media, storytelling & audience building",
                    "Product / UX / design",
                    "Crypto / blockchain / DeFi (optional)",
                    "Other",
                ],
                tags=["node"],
            ),
            MC(
                "experience_level",
                "Experience in your strongest skill",
                [
                    "Learning / beginner",
                    "Can contribute with guidance",
                    "Can work independently",
                    "Advanced / professional",
                    "Can lead / mentor",
                ],
                tags=["node", "proof"],
            ),
            L("impressive", "Most impressive thing you've built or accomplished", tags=["proof", "node"]),
            L("shipped_before", "What have you built, shipped, led, or contributed to before?", tags=["proof"]),
            L("go_to_for", "What do people typically come to you for help with?", tags=["proof", "node"]),
            L("build_30_days", "What could you build independently in 30 days?", tags=["proof", "intent"]),
            MC(
                "ability_vs_willingness",
                "For your strongest skill: are you able AND willing to deploy it in a collaboration soon?",
                [
                    "Able and willing now",
                    "Able but not willing right now",
                    "Willing but still building ability",
                    "Neither right now",
                ],
                tags=["intent", "commitment"],
            ),
            S("portfolio", "Portfolio / GitHub / site / public proof links", tags=["proof"]),
            L("offer", "What can you offer others in this network right now?", tags=["edge", "intent"]),
            L("need", "What do you need most to move forward?", tags=["demand", "edge"]),
            MC(
                "pulse_familiarity",
                "Familiarity with PulseChain / HEX / PulseX",
                [
                    "New / exploring",
                    "Occasional user",
                    "Regular participant",
                    "Experienced contributor",
                    "Building here",
                    "Not involved — here for people / skills",
                ],
                tags=["context", "node"],
            ),
        ],
    }
)

# ── 4 ECONOMIC BALANCE SHEET ────────────────────────────────────────────────
sections.append(
    {
        "id": "balance_sheet",
        "title": "4 · Economic balance sheet — what you can deploy",
        "help": "Wealth ≠ deployable capital. Audience ≠ distribution power. Ranges OK. Never paste secrets.",
        "optional": True,
        "priority": "matching",
        "items": [
            H("Deployable resources", "What could be recombined into enterprises."),
            MC(
                "deployable_capital",
                "Deployable capital for the right opportunity (not net worth)",
                [
                    "None",
                    "Sweat only",
                    "Small (hundreds)",
                    "Medium (low thousands)",
                    "Meaningful (mid thousands+)",
                    "Prefer not to say",
                    "I allocate capital for others / as a role",
                ],
                tags=["node", "commitment", "intent"],
            ),
            MC(
                "capital_conditions",
                "Under what conditions would you deploy capital?",
                [
                    "Won't deploy",
                    "Only with trusted team",
                    "Only with clear ownership",
                    "Only after seeing traction",
                    "Open to early / experimental",
                    "N/A",
                ],
                tags=["intent", "commitment"],
            ),
            L("distribution", "Distribution you control (channels, audiences, lists) — and whether it converts", tags=["node", "proof"]),
            MC(
                "audience_vs_distribution",
                "If you have an audience: followers vs real distribution power?",
                [
                    "No audience",
                    "Followers but weak conversion",
                    "Can reliably drive attention / sales",
                    "Have owned channels / lists that convert",
                    "Prefer not to say",
                ],
                tags=["node", "proof"],
            ),
            L("existing_businesses", "Existing businesses or products you run — and partnership surface", tags=["node", "edge"]),
            L("underutilized_assets", "Underutilized assets (tools, IP, equipment, facilities, code, lists, licenses…)", tags=["node"]),
            L("physical_assets", "Physical assets / geographic presence useful for ops", tags=["node"]),
            L("ip_assets", "IP or knowledge assets that could be commercialized", tags=["node"]),
            L("social_capital", "Relationships / access you can open (intros) — who/what, not gossip", tags=["edge", "node"]),
            L("external_reach", "Important access OUTSIDE Pulse (industries, companies, investors, suppliers, markets)", tags=["edge", "node"]),
            CB(
                "purchasing_categories",
                "Recurring spend you influence (group buying / procurement potential)",
                [
                    "Hosting / cloud",
                    "Software tools",
                    "Ads / distribution",
                    "Professional services",
                    "Manufacturing",
                    "Insurance / legal",
                    "Other",
                    "None / prefer not",
                ],
                tags=["demand", "node"],
            ),
            L("resources_contribute", "Resources, tools, or infrastructure you could contribute to a team", tags=["node", "edge"]),
        ],
    }
)

# ── 5 PROJECTS (entity-shaped) ──────────────────────────────────────────────
sections.append(
    {
        "id": "projects",
        "title": "5 · Projects — treat as entities",
        "help": "Don't bury projects inside vibes. Purpose, stage, gaps, bottlenecks, commercial goal.",
        "optional": True,
        "priority": "matching",
        "items": [
            MC(
                "has_project",
                "Do you have an active or planned project to list?",
                ["Yes — active", "Yes — planned", "Multiple", "No", "Prefer not"],
                tags=["node", "heartbeat"],
            ),
            S("project_name", "Project name / working title", tags=["node"]),
            L("project_purpose", "Purpose — what problem, for whom?", tags=["node", "demand"]),
            MC(
                "project_stage",
                "Stage",
                ["Idea", "Prototype", "Private beta", "Live", "Paused", "Abandoned", "N/A"],
                tags=["heartbeat", "node"],
            ),
            L("project_team", "Team members / roles filled", tags=["edge", "node"]),
            L("project_resources", "Resources the project already has", tags=["node"]),
            L("project_missing", "Missing resources / people / capabilities", tags=["demand", "edge"]),
            L("project_customers", "Target customers", tags=["demand", "node"]),
            L("project_bottlenecks", "Current bottlenecks", tags=["demand", "heartbeat"]),
            L("project_commercial", "Commercial objectives", tags=["intent", "commitment"]),
            L("project_milestones", "Next milestones", tags=["heartbeat", "intent"]),
            L("project_help_wanted", "Who should apply / what help do you want?", tags=["demand", "edge"]),
            MC(
                "duplicate_aware",
                "Do you know others independently working on the same problem?",
                YES_NO,
                tags=["edge", "context"],
            ),
        ],
    }
)

# ── 6 INCENTIVES + CONDITIONAL INTENT ───────────────────────────────────────
sections.append(
    {
        "id": "incentives",
        "title": "6 · Incentives & conditional intent (future graph)",
        "help": "What unlocks action. Same skills ≠ same deal.",
        "optional": True,
        "priority": "intent",
        "items": [
            CB(
                "motivators",
                "What primarily motivates you to collaborate?",
                [
                    "Money / cash",
                    "Ownership / equity",
                    "Recognition",
                    "Influence",
                    "Intellectual stimulation",
                    "Ideological alignment",
                    "Independence",
                    "Social belonging",
                    "Access / network",
                    "Personal ambition / shipping",
                ],
                tags=["intent", "context"],
            ),
            L("would_build_if", "What would you build given sufficient resources?", tags=["intent"]),
            L("would_buy_if", "What would you buy if it existed?", tags=["intent", "demand"]),
            L("would_fund_if", "What would you fund under the right conditions?", tags=["intent", "commitment"]),
            L("career_change_if", "What would make you change careers or focus?", tags=["intent"]),
            L("enter_pulse_if", "What would cause you to enter (or go deeper into) Pulse?", tags=["intent", "context"]),
            L("leave_pulse_if", "What would cause you to leave or shrink Pulse involvement?", tags=["intent", "context"]),
            L("waiting_for", "What are you waiting for before taking action?", tags=["intent", "heartbeat"]),
            L("deal_structure", "Preferred deal structures (equity, cash, revenue share, volunteer…)", tags=["commitment", "intent"]),
            L("ambition", "What would you work on if you had the right team?", tags=["intent"]),
            L("bottleneck_ambition", "What's preventing you from building that?", tags=["demand", "intent"]),
            MC(
                "commercial",
                "Interest in commercially viable businesses?",
                [
                    "Yes — revenue-oriented",
                    "Open if fit is right",
                    "Prefer non-commercial / open / research",
                    "Not sure",
                ],
                tags=["intent", "commitment"],
            ),
        ],
    }
)

# ── 7 PROBLEMS ──────────────────────────────────────────────────────────────
sections.append(
    {
        "id": "problems",
        "title": "7 · Problems — the problem database",
        "help": "Recurring problems can outvalue the people directory. Technical, commercial, personal ops, community infra…",
        "optional": True,
        "priority": "demand",
        "items": [
            L("problem_top", "Biggest problem you're trying to solve right now", tags=["demand", "heartbeat"]),
            L("problem_community", "Biggest problem you see in the Pulse / builder community", tags=["demand", "context"]),
            L("problem_recurring", "A recurring problem you or others hit that could be a product/service", tags=["demand"]),
            L("unsolved_product", "Biggest unsolved problem or missing product you see", tags=["demand"]),
            L("failed_attempts", "What has already been tried on this problem — and why it failed?", tags=["context", "outcome"]),
            L("zero_result", "Something you searched for / asked for and couldn't get", tags=["demand", "outcome"]),
            CB(
                "problem_types",
                "Problem types you'd submit or help with",
                [
                    "Technical",
                    "Financial / capital",
                    "Commercial / GTM",
                    "Logistical / ops",
                    "Personal productivity",
                    "Community infrastructure",
                    "Legal / compliance",
                    "Other",
                ],
                tags=["demand", "edge"],
            ),
            L("assemble_team", "If you could assemble a small team tomorrow, what would you build?", tags=["intent", "demand"]),
            L("recommend_projects", "Existing projects/tools you'd recommend or support", tags=["edge", "context"]),
        ],
    }
)

# ── 8 COLLABORATION EDGES ───────────────────────────────────────────────────
sections.append(
    {
        "id": "collab",
        "title": "8 · Collaboration edges",
        "help": "Who ↔ who. Structured intents for matching.",
        "optional": True,
        "priority": "matching",
        "items": [
            CB(
                "collab_types",
                "Collaboration types you're open to",
                [
                    "Co-founding",
                    "Joining a team",
                    "Open-source",
                    "Side projects / hackathons",
                    "Professional / freelance",
                    "Testing / feedback",
                    "Mentoring / advising",
                    "Learning together",
                    "Partnerships / intros",
                    "Casual networking",
                ],
                tags=["edge", "intent"],
            ),
            CB(
                "connect_with",
                "People / skills you want to connect with",
                [
                    "Developers / protocol engineers",
                    "Designers / product",
                    "AI / automation",
                    "Researchers / analysts",
                    "Security / infra",
                    "Founders / operators",
                    "Marketing / growth / content",
                    "Community builders",
                    "Mentors / advisors",
                    "Sales / distribution",
                    "Legal / compliance",
                    "Manufacturing / logistics",
                    "Capital allocators",
                    "Anyone complementary",
                ],
                tags=["edge", "demand"],
            ),
            CB(
                "networking_formats",
                "Useful formats",
                [
                    "Builder group chat",
                    "Talent / project directory (opt-in)",
                    "Matching / intros",
                    "Build sessions / hackathons",
                    "Workshops / mentorship",
                    "Local meetups",
                    "Mailing list digests",
                    "None right now",
                ],
                tags=["edge", "permission"],
            ),
            CB(
                "work_style",
                "How you prefer to work",
                [
                    "Async / written first",
                    "Voice / video",
                    "Pairing / live builds",
                    "Clear ownership + check-ins",
                    "Tight daily collab",
                    "Loose / when needed",
                ],
                tags=["edge", "context"],
            ),
            L("dealbreakers", "Dealbreakers for collaboration", tags=["edge", "intent"]),
            MC(
                "intros_ok",
                "Warm intros OK if fit looks strong?",
                [
                    "Yes — permission each time",
                    "Yes — blanket OK for relevant fits",
                    "Only if I opted into contact above",
                    "No intros",
                ],
                tags=["permission", "edge"],
            ),
            L("help_others", "What could you help another builder with right now?", tags=["edge", "intent"]),
            L("help_needed", "What help/intros/resources would move your work forward?", tags=["demand", "edge"]),
            MC(
                "reliability",
                "How would people who worked with you describe your reliability?",
                ["Unknown / unproven", "Usually deliver", "Consistently deliver", "Prefer references later", "N/A"],
                tags=["proof"],
            ),
        ],
    }
)

# ── 9 SKILLS DETAIL (optional depth) ────────────────────────────────────────
sections.append(
    {
        "id": "skills_detail",
        "title": "9 · Skills detail (optional depth)",
        "help": "Fine-grained human capital. Grinders go deep here.",
        "optional": True,
        "priority": "depth",
        "items": [
            CB(
                "skills_eng",
                "Engineering / science",
                [
                    "Software",
                    "Smart contracts",
                    "Distributed systems",
                    "Data / analytics",
                    "Math / stats",
                    "Hardware",
                    "Robotics",
                    "Security / audit",
                    "DevOps / cloud",
                    "None",
                ],
                tags=["node"],
            ),
            CB(
                "skills_ai",
                "AI / automation",
                ["ML", "LLMs / agents", "Automation / scripting", "Robotics", "Evals", "None"],
                tags=["node"],
            ),
            CB(
                "skills_biz",
                "Business / ops",
                ["GTM / company building", "Product", "Ops", "Recruiting", "Support", "None"],
                tags=["node"],
            ),
            CB(
                "skills_finance",
                "Finance",
                ["Accounting", "Modeling", "Econ / markets", "Quant (no balances)", "Treasury ops", "None"],
                tags=["node"],
            ),
            CB(
                "skills_sales",
                "Sales / distribution",
                ["Direct sales", "BD / partnerships", "Negotiation", "Channels", "Growth marketing", "None"],
                tags=["node"],
            ),
            CB(
                "skills_physical",
                "Physical / logistics",
                ["Manufacturing", "Supply chain", "Facilities", "Trades", "Fulfillment", "None"],
                tags=["node"],
            ),
            CB(
                "skills_legal",
                "Legal / IP",
                ["Contracts", "Compliance", "IP", "Entity knowledge", "None"],
                tags=["node"],
            ),
            CB(
                "skills_media",
                "Media / audience",
                ["Writing / docs", "Video / podcast", "Design / brand", "Community", "Social growth", "PR", "None"],
                tags=["node"],
            ),
            L("tools", "Tools, languages, stacks (free text)", tags=["node", "context"]),
            CB(
                "build_domains",
                "Domains you'd contribute to",
                [
                    "Wallets / UX",
                    "HEX tools",
                    "DEX / DeFi",
                    "Bridges / infra",
                    "Analytics",
                    "Security",
                    "AI / agents",
                    "Dev tools",
                    "Education",
                    "Consumer / games",
                    "Non-crypto businesses",
                    "Physical products",
                    "Open to anything",
                ],
                tags=["intent", "edge"],
            ),
        ],
    }
)

# ── 10 PULSE COLOR (demoted) ────────────────────────────────────────────────
sections.append(
    {
        "id": "pulse_color",
        "title": "10 · Pulse context (optional color — not the monopoly)",
        "help": "Useful distribution/context. Lower priority than matching primitives. No bag sizes / net worth.",
        "optional": True,
        "priority": "color",
        "items": [
            MC(
                "describe_you_pulse",
                "In-ecosystem identity",
                [
                    "Mostly HEX",
                    "Mostly PulseChain / PLS",
                    "Mostly trading",
                    "Equal HEX + Pulse",
                    "Memecoins",
                    "Builder",
                    "Content / educator",
                    "Watching",
                    "Other",
                ],
                tags=["color", "context"],
            ),
            MC(
                "when_involved",
                "When first involved with HEX/Pulse?",
                [
                    "Very early HEX",
                    "Pre-PulseChain",
                    "Launch / sacrifice era",
                    "2023",
                    "2024",
                    "2025",
                    "2026",
                    "Not involved yet",
                ],
                tags=["color", "context"],
            ),
            L("first_heard", "How did you first hear about HEX or PulseChain?", tags=["color"]),
            CB(
                "info_sources",
                "Where you get Pulse/HEX info",
                [
                    "RH streams",
                    "X",
                    "Telegram",
                    "Discord",
                    "YouTube",
                    "Dashboards",
                    "Friends",
                    "Docs",
                    "AI tools",
                ],
                tags=["color", "context"],
            ),
            L("wishlist_product", "One Pulse/HEX product you'd snap into existence", tags=["demand", "color"]),
            L("pain_onboarding", "Worst onboarding friction for you or someone else", tags=["demand", "color"]),
            L("pls_better_worse", "What Pulse does better AND worse than other chains", tags=["color"]),
            L("hex_explain", "Explain HEX to a sharp beginner in your own words", tags=["color", "proof"]),
            L("base_case_short", "Optional: one-paragraph HEX or Pulse thesis (color)", tags=["color"]),
            L("culture_rant", "Culture: what's toxic, underrated, should stop", tags=["color"]),
        ],
    }
)

# ── 11 OPEN + OUTCOME HOOKS ─────────────────────────────────────────────────
sections.append(
    {
        "id": "open",
        "title": "11 · Open dump & outcome hooks",
        "help": "Unrestricted fields + seeds for learning loop.",
        "optional": True,
        "priority": "context",
        "items": [
            L("should_have_asked", "What should we have asked but didn't?", tags=["context"]),
            L("catch_all", "Anything else — rant, idea, warning, win, links", tags=["context"]),
            L("match_focus", "If we only match you on ONE thing, what should it be?", tags=["intent", "edge"]),
            L("one_sentence", "One-sentence takeaway to remember from your answers", tags=["context"]),
            MC(
                "ok_outcome_followup",
                "If we make an intro, OK to ask later whether it led to anything?",
                ["Yes", "No"],
                tags=["outcome", "permission"],
            ),
            MC(
                "ok_anonymized_intel",
                "OK to receive anonymized community intelligence (demand, projects, gaps) in exchange for updates?",
                ["Yes", "No"],
                tags=["permission", "distribution"],
            ),
            SC("survey_worth", "How worthwhile so far?", "Waste", "Glad I did it", tags=["outcome"]),
            MC("followup_ok", "OK to follow up about directory / matching experiments?", ["Yes", "No"], tags=["permission"]),
        ],
    }
)

# Face copy: titles only. Kill section/header sermons (not helpful to respondents).
for _s in sections:
    _s["help"] = ""
    for _i in _s.get("items") or []:
        if _i.get("type") == "header":
            _i["help"] = ""

# Match priority: contact first, then fuel that makes intros useful, demote color/depth.
SECTION_ORDER = [
    "permission",      # 0 contact / activation
    "demand",          # 1 what is wanted + seriousness
    "talent",          # 2 who + proof
    "heartbeat",       # 3 what's true now
    "projects",        # 4 project entities
    "balance_sheet",   # 5 deployable resources
    "collab",          # 6 collaboration edges
    "incentives",      # 7 conditional intent
    "problems",        # 8 problem database
    "skills_detail",   # 9 optional depth
    "pulse_color",     # 10 optional Pulse color
    "open",            # 11 catch-all + outcome hooks
]
by_id = {s["id"]: s for s in sections}
missing = [sid for sid in SECTION_ORDER if sid not in by_id]
extra = [s["id"] for s in sections if s["id"] not in SECTION_ORDER]
if missing or extra:
    raise SystemExit(f"section order mismatch missing={missing} extra={extra}")
sections = [by_id[sid] for sid in SECTION_ORDER]
for i, s in enumerate(sections):
    # Renumber face title: "N · rest" or plain → keep text after first ·
    rest = s["title"].split(" · ", 1)[-1] if " · " in s["title"] else s["title"]
    s["title"] = f"{i} · {rest}"

spec = {
    "id": "pulsechain-builder-network",
    "title": "PulseChain Network",
    "version": "coordination-v1",
    "description": (
        "Answer what you want. More is better.\n\n"
        "Every page: keep going, or submit what you have — early quit still counts.\n\n"
        "No exact holdings, income, or net worth. Stay anonymous if you want."
    ),
    "sections": sections,
}

out = Path(__file__).with_name("questions.json")
out.write_text(json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8")

# Tag frequency for SCORE summary
from collections import Counter

tags = Counter()
n = 0
for s in sections:
    for i in s["items"]:
        if i.get("type") == "header" or not i.get("id"):
            continue
        n += 1
        for t in i.get("tags") or []:
            tags[t] += 1

summary = {
    "sections": len(sections),
    "questions": n,
    "section_order": [s["id"] for s in sections],
    "tag_counts": dict(tags.most_common()),
    "killed_vs_prior": [
        "USD bag sizes / net worth / wallet addresses",
        "Forced complete profiles / required gates",
        "Price-multiple grids as core (demoted/removed; short thesis kept as color)",
        "Treating Pulse lore as primary product",
    ],
    "added_for_coordination": [
        "Heartbeat section (current activity / change)",
        "Demand + commitment ladder",
        "Deployable capital ≠ wealth; audience ≠ distribution",
        "Project-as-entity fields",
        "Conditional intent + incentives",
        "Problem database seeds",
        "Negative preferences; outcome follow-up permission",
        "Participation visibility levels",
    ],
}
Path(__file__).with_name("SCORE.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
print(json.dumps(summary, indent=2))
print(f"wrote {out}")
