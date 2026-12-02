import re
import urllib.request

urls = {
    "Demand": "https://docs.google.com/forms/d/e/1FAIpQLSff-qybKWbKD43f5UrD3lo69XCHpebdV9qi_-3vcrO9mebssg/viewform",
    "Reach": "https://docs.google.com/forms/d/e/1FAIpQLSfyAcxAw7epJHnbt4WLCL-GvGkAfJDsjWXN0AaQkFoL6lKCow/viewform",
    "Talent": "https://docs.google.com/forms/d/e/1FAIpQLScYrXLa-fmQO6vULwF7I4q8hz3SvxgRrUND2L92Y8BtfuLu3w/viewform",
    "Heartbeat": "https://docs.google.com/forms/d/e/1FAIpQLSc_OCaGaS-vVfR6CKtp4k_2VDgxV-d9DDgtVfpPVX2d7jNdLQ/viewform",
    "Projects": "https://docs.google.com/forms/d/e/1FAIpQLSdK2a4TzXWuX5rDIFjuqWnHsN8fCrLmLWAJCVUlSc8-Z2nw4A/viewform",
}
checks = {
    "Demand": [
        "What kind of tools do you want to see on Pulse?",
        "What do you already pay for regularly",
        "disappointed you",
        "ONE tool built this year",
        "prepay, waitlist",
        "owns",
        "when Pulse cannot",
        "Interested in a referral website",
    ],
    "Reach": [
        "Where do you actually hang out",
        "Favorite wallet to use day-to-day",
        "Why that wallet",
        "actively hold or use",
        "decision-maker",
    ],
    "Talent": [
        "Favorite wallet / signing setup",
        "Stack you ship",
        "made money",
        "Hours/week",
        "Deal shapes you will take",
        "Coins/chains you actually build on",
    ],
    "Heartbeat": [
        "crypto attention",
        "buy, sell, stake, or bridge",
        "Wallet you opened most",
        "quit or go quiet",
        "go loud again",
        "narrative people believe",
    ],
    "Projects": [
        "paying users, waitlist",
        "Chain / wallet assumptions",
        "coins or assets does the user need",
        "Revenue so far",
        "competitor or substitute",
        "vanished for 90 days",
    ],
}
ua = {"User-Agent": "Mozilla/5.0"}
for name, url in urls.items():
    req = urllib.request.Request(url, headers=ua)
    with urllib.request.urlopen(req, timeout=40) as resp:
        html = resp.read().decode("utf-8", "replace")
        code = resp.status
    pub = re.search(r"1FAIpQLS[A-Za-z0-9_-]+", html)
    title = re.search(r"<title>([^<]+)</title>", html)
    print("===", name, "HTTP", code, "bytes", len(html))
    print(" title:", title.group(1) if title else "?")
    print(" pub:", pub.group(0) if pub else "NONE")
    low = html.lower()
    for n in checks[name]:
        print(" ", "ON" if n.lower() in low else "MISSING", n)
    # FB payload question strings
    qs = re.findall(
        r"\[(\d+),\s*\"((?:What|Which|Where|Who|Would|Did|If |Favorite|Are you|Last |Paying|Stack|Hours|One |This month)[^\"]{0,160})\"",
        html,
    )
    print(" q-like:", len(qs))
    for _, q in qs[:25]:
        print("  -", q[:160])
