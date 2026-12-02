"""Score a builder-network packet against match-rubric.json (v4.1)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RUBRIC = json.loads((ROOT / "match-rubric.json").read_text(encoding="utf-8"))


def filled(answers: dict, key: str) -> bool:
    v = answers.get(key)
    if v is None:
        return False
    if isinstance(v, list):
        return len(v) > 0
    return bool(str(v).strip())


def any_filled(answers: dict, keys: list[str]) -> bool:
    return any(filled(answers, k) for k in keys)


def _norm_title(s: str) -> str:
    return " ".join(str(s or "").strip().lower().split())


def flatten_answers(payload: dict) -> dict:
    out: dict = {}
    top = payload.get("answers")
    if isinstance(top, dict):
        out.update(top)
    for form in payload.get("forms") or []:
        if not isinstance(form, dict):
            continue
        ans = form.get("answers")
        if isinstance(ans, dict):
            out.update(ans)
    return out


def _title_index(answers: dict) -> dict[str, object]:
    return {_norm_title(k): v for k, v in answers.items() if str(v or "").strip() or (isinstance(v, list) and v)}


def titles_hit(answers: dict, titles: list[str] | None) -> list[str]:
    """Return matching title strings that have answers (exact norm or containment)."""
    if not titles:
        return []
    idx = _title_index(answers)
    hits: list[str] = []
    for t in titles:
        nt = _norm_title(t)
        if nt in idx:
            hits.append(t)
            continue
        # containment either way (Forms sometimes shorten)
        for ak, av in idx.items():
            if nt in ak or ak in nt:
                if av is not None and (isinstance(av, list) and av or str(av).strip()):
                    hits.append(t)
                    break
        # also direct key match in answers
        if t in answers and filled(answers, t):
            if t not in hits:
                hits.append(t)
    return hits


def map_filled(answers: dict, map_key: str) -> bool:
    return len(titles_hit(answers, (RUBRIC.get("title_maps") or {}).get(map_key) or [])) > 0


def map_value(answers: dict, map_key: str) -> str | None:
    titles = (RUBRIC.get("title_maps") or {}).get(map_key) or []
    idx = _title_index(answers)
    for t in titles:
        nt = _norm_title(t)
        if nt in idx:
            v = idx[nt]
            return ", ".join(str(x) for x in v) if isinstance(v, list) else str(v).strip()
        for ak, av in idx.items():
            if nt in ak or ak in nt:
                return ", ".join(str(x) for x in av) if isinstance(av, list) else str(av).strip()
        if filled(answers, t):
            v = answers[t]
            return ", ".join(str(x) for x in v) if isinstance(v, list) else str(v).strip()
    return None


def resolve_contact_channels(answers: dict) -> list[str]:
    aliases = (RUBRIC.get("reachable") or {}).get("title_aliases") or {}
    keys = (RUBRIC.get("reachable") or {}).get("any_contact") or []
    found: list[str] = []
    title_index = _title_index(answers)
    for key in keys:
        if filled(answers, key):
            found.append(key)
            continue
        for alias in aliases.get(key) or []:
            hit = title_index.get(_norm_title(alias))
            if hit is not None and str(hit).strip():
                found.append(key)
                break
    for k, v in answers.items():
        if not str(v or "").strip():
            continue
        nk = _norm_title(k)
        if "email" in nk and "email" not in found:
            found.append("email")
        if (nk in ("x", "twitter", "x / twitter", "x handle", "x / twitter handle") or nk.startswith("x /")) and "x" not in found:
            found.append("x")
        if ("telegram" in nk or nk == "tg") and "telegram" not in found:
            found.append("telegram")
        if "discord" in nk and "discord" not in found:
            found.append("discord")
    return found


def newsletter_opt_in(answers: dict) -> bool:
    cfg = RUBRIC.get("newsletter") or {}
    yes = { _norm_title(y) for y in (cfg.get("yes_values") or ["Yes"]) }
    aliases = [_norm_title(a) for a in (cfg.get("title_aliases") or [])]
    for k, v in answers.items():
        nk = _norm_title(k)
        if nk in aliases or "newsletter" in nk:
            nv = _norm_title(str(v or ""))
            if nv in yes or nv.startswith("yes") or nv == "maybe later":
                return True
    return False


def intro_ready_state(answers: dict) -> str | None:
    """yes | soft | no | None if unanswered."""
    micro = RUBRIC.get("micro_asks") or {}
    titles = micro.get("intro_ready") or []
    raw = None
    for t in titles:
        if filled(answers, t):
            raw = str(answers[t]).strip()
            break
        for k, v in answers.items():
            if "ready for intros" in _norm_title(k) and str(v or "").strip():
                raw = str(v).strip()
                break
        if raw:
            break
    if not raw:
        return None
    nr = _norm_title(raw)
    for y in micro.get("intro_ready_yes") or ["yes"]:
        if _norm_title(y) in nr or nr.startswith("yes"):
            return "yes"
    for n in micro.get("intro_ready_no") or ["not now"]:
        if _norm_title(n) in nr or nr in ("no", "not now"):
            return "no"
    for s in micro.get("intro_ready_soft") or ["soft"]:
        if _norm_title(s) in nr or "soft" in nr or "maybe" in nr:
            return "soft"
    return "soft"


def education_hat(answers: dict) -> str | None:
    for k, v in answers.items():
        if "mainly here" in _norm_title(k) and str(v or "").strip():
            nv = _norm_title(str(v))
            if "teach" in nv and "tak" in nv:
                return "both"
            if "teach" in nv:
                return "teaching"
            if "tak" in nv:
                return "taking"
            return str(v).strip()[:40]
    return None


def form_slug(payload: dict) -> str | None:
    mapping = RUBRIC.get("form_actions") or {}
    candidates: list[str] = []
    for key in ("id", "short"):
        if payload.get(key):
            candidates.append(str(payload[key]))
    for form in payload.get("forms") or []:
        if isinstance(form, dict):
            for key in ("id", "short"):
                if form.get(key):
                    candidates.append(str(form[key]))
    for raw in candidates:
        slug = raw.lower().replace(" ", "_").replace("/", "_")
        if slug in mapping:
            return slug
        for mk in mapping:
            if mk.replace("_", "") in slug.replace("_", "") or slug in mk:
                return mk
            if raw.lower() == "content" and mk.startswith("content"):
                return mk
    return None


def default_action(payload: dict) -> str:
    slug = form_slug(payload)
    if slug:
        return (RUBRIC.get("form_actions") or {}).get(slug, "park")
    return "park"


def one_line_from_maps(answers: dict, map_keys: list[str]) -> str | None:
    for mk in map_keys:
        v = map_value(answers, mk)
        if v:
            titles = (RUBRIC.get("title_maps") or {}).get(mk) or [mk]
            return f"{titles[0]}: {v[:80]}"
    return None


def project_triage(answers: dict) -> str:
    """customer | partner | corpse | theater"""
    last = _norm_title(map_value(answers, "project_last_use") or "")
    pay = _norm_title(map_value(answers, "project_pay") or "")
    stage = _norm_title(map_value(answers, "project_stage") or "")
    want = _norm_title(map_value(answers, "project_want") or "")
    bus = _norm_title(map_value(answers, "project_bus") or "")

    if "abandon" in stage or "paused" in stage:
        return "corpse"
    if "never" in last and ("never" in pay or "neither" in pay or not pay):
        if "idea" in stage or not stage:
            return "theater"
        return "corpse"
    if ">90" in last or "90 days" in last:
        if "never" in pay or "neither" in pay:
            return "corpse"
    if any(x in want for x in ("feedback", "listing only", "listing")):
        if "never" in last:
            return "theater"
    if any(x in want for x in ("capital", "partner", "cofound", "intro")) or "intro" in want:
        if "this week" in last or "this month" in last or "live" in stage or "beta" in stage:
            return "partner"
        if "paid" in pay or "tip" in pay or "waitlist" in pay:
            return "partner"
    if "this week" in last or "this month" in last:
        if "paid" in pay or "waitlist" in pay or "tip" in pay:
            return "customer"
        return "partner" if "yes" in bus or "keep" in bus else "customer"
    if "live" in stage or "beta" in stage:
        return "customer" if ("paid" in pay or "waitlist" in pay) else "partner"
    if "idea" in stage or "prototype" in stage:
        return "theater"
    return "theater"


def unblock_route(answers: dict) -> str:
    """intro | build — recurring/peers+pay → build."""
    peers = _norm_title(map_value(answers, "unblock_peers") or "")
    paid = _norm_title(map_value(answers, "unblock_paid") or "")
    many = any(x in peers for x in ("many", "whole", "community", "a few"))
    paid_try = bool(paid) and not any(x in paid for x in ("no", "never", "n/a", "none"))
    if many and paid_try:
        return "build"
    if "whole" in peers or "many" in peers:
        return "build"
    return "intro"


def strength_tier(base_ok: bool, strong: bool, park: bool = False) -> str:
    if park:
        return "park"
    if not base_ok:
        return "thin"
    return "strong" if strong else "intro_eligible"


def score(payload: dict) -> dict:
    answers = flatten_answers(payload)
    channels = resolve_contact_channels(answers)
    reachable = len(channels) > 0

    # Title-map signals
    has_demand = map_filled(answers, "demand") or any_filled(answers, RUBRIC.get("any_demand") or [])
    has_supply = map_filled(answers, "supply") or any_filled(answers, RUBRIC.get("any_supply") or [])
    has_avail = map_filled(answers, "availability") or any_filled(answers, RUBRIC.get("any_availability") or [])
    has_boost = map_filled(answers, "boosts") or any_filled(answers, RUBRIC.get("boosts") or [])
    has_demote = map_filled(answers, "demote")

    action = default_action(payload)
    slug = form_slug(payload) or ""
    lane_map = RUBRIC.get("lane_map") or {}
    desk_lane = lane_map.get(action, action)
    tag = None
    strength_note = ""
    ready = intro_ready_state(answers)
    hat = education_hat(answers)

    # --- Lane-aware ---
    if action == "intro" and slug == "talent":
        supply_ok = map_filled(answers, "talent_offer") or has_supply
        avail_ok = map_filled(answers, "talent_hours") or has_avail
        proof = map_filled(answers, "talent_proof")
        deals = map_filled(answers, "talent_deals")
        not_intro = map_filled(answers, "talent_not_intro")
        inverse = map_filled(answers, "talent_inverse")
        bw = _norm_title(map_value(answers, "talent_bandwidth") or "")
        park_bw = "full plate" in bw or "park me" in bw
        proof_gate = "only after" in bw or "proof/pay" in bw or "proof" in bw and "pay" in bw
        if not reachable or ready == "no" or park_bw:
            tier = "park"
            desk_lane = "park"
            action = "park"
            if park_bw:
                tag = "bandwidth_park"
                strength_note = "full plate — park"
            elif ready == "no":
                tag = "not_ready"
                strength_note = "said not now"
            else:
                tag = "no_channel"
                strength_note = "Talent needs a handle"
        else:
            base = supply_ok and avail_ok
            strong = proof or deals or has_boost
            if proof_gate or ready == "soft":
                # soft / proof-first → stay intro but thin unless strong proof
                tier = strength_tier(base and strong, False) if proof_gate else strength_tier(base, strong)
                if proof_gate and tier == "strong":
                    tier = "intro_eligible"
                tag = "talent_gated" if proof_gate else "talent_supply"
                strength_note = "supply+hours" + ("+proof" if proof else "")
                if ready == "soft":
                    strength_note += "; soft ready"
                if proof_gate:
                    strength_note += "; only after proof/pay"
            else:
                tier = strength_tier(base, strong)
                tag = "talent_supply"
                strength_note = "supply+hours" + ("+proof" if proof else "")
            if not_intro:
                strength_note += "; has who-not"
            if inverse:
                strength_note += "; has inverse"
        signal = one_line_from_maps(
            answers,
            [
                "talent_offer",
                "talent_not_intro",
                "talent_inverse",
                "talent_bandwidth",
                "talent_proof",
                "talent_hours",
                "talent_deals",
            ],
        ) or one_line_signal_fallback(answers, "intro")

    elif action == "intro" and slug == "unblock":
        route = unblock_route(answers)
        stuck = map_filled(answers, "unblock_stuck")
        if route == "build":
            action = "build"
            desk_lane = "project"
            tag = "unblock_product"
            base = stuck and (map_filled(answers, "unblock_peers") or map_filled(answers, "unblock_paid"))
            tier = strength_tier(base, has_boost or map_filled(answers, "unblock_paid"), park=False)
            if not reachable:
                tier = "thin"
            strength_note = "recurring block → build slate"
        else:
            tag = "unblock_match"
            if not reachable or ready == "no":
                tier = "park"
                desk_lane = "park"
                action = "park"
                strength_note = "match needs channel"
            else:
                base = stuck and (map_filled(answers, "unblock_person") or has_demand)
                tier = strength_tier(base, map_filled(answers, "unblock_paid") or has_boost)
                strength_note = "one-off → intro"
        signal = one_line_from_maps(answers, ["unblock_stuck", "unblock_person", "unblock_peers", "unblock_paid"]) or one_line_signal_fallback(answers, "intro")

    elif slug == "onboarding_rails":
        action = "build"
        desk_lane = "project"
        one = map_filled(answers, "onboard_one_step")
        moved = map_filled(answers, "onboard_last_move")
        pay = map_filled(answers, "onboard_pay_step")
        hand = map_filled(answers, "onboard_handholding")
        buddy = map_filled(answers, "onboard_buddy_fail")
        move_val = _norm_title(map_value(answers, "onboard_last_move") or "")
        never = "never" in move_val
        if one and (pay or hand or (moved and not never)):
            tag = "onboard_rail"
            strong = pay or (moved and not never) or has_boost
            tier = strength_tier(True, strong)
            strength_note = "ONE broken step + path reality"
        elif one or buddy or map_filled(answers, "onboard_first_24h"):
            tag = "onboard_rail"
            tier = "intro_eligible" if one else "thin"
            strength_note = "rail signal thin on pay/use"
        elif map_filled(answers, "onboard_worst") or map_filled(answers, "onboard_path"):
            tag = "onboard_weak"
            tier = "thin"
            strength_note = "path appetite only"
        else:
            tag = "onboard_empty"
            tier = "thin"
            strength_note = "no rail spine"
        if map_filled(answers, "onboard_inverse") and not one:
            strength_note += "; inverse without ONE step"
        signal = one_line_from_maps(
            answers,
            [
                "onboard_one_step",
                "onboard_pay_step",
                "onboard_last_move",
                "onboard_buddy_fail",
                "onboard_first_24h",
                "onboard_handholding",
                "onboard_worst",
            ],
        ) or one_line_signal_fallback(answers, "build")

    elif slug == "safety_scams":
        action = "build"
        desk_lane = "project"
        one = map_filled(answers, "safety_one_tool")
        near = map_filled(answers, "safety_near")
        pay = map_filled(answers, "safety_pay")
        pay_val = _norm_title(map_value(answers, "safety_pay") or "")
        pays = pay and not any(x in pay_val for x in ("never", "not sure", "free only"))
        if one and (near or pay):
            tag = "safety_tool"
            tier = strength_tier(True, pays or has_boost or ("this week" in _norm_title(map_value(answers, "safety_near") or "")))
            strength_note = "ONE safety tool + near-miss/pay"
        elif one:
            tag = "safety_tool"
            tier = "thin"
            strength_note = "ONE tool thin"
        else:
            tag = "safety_weak"
            tier = "thin"
            strength_note = "fear / taxonomy only"
        signal = one_line_from_maps(answers, ["safety_one_tool", "safety_pay", "safety_near", "safety_inverse"]) or one_line_signal_fallback(answers, "build")

    elif slug == "defi_yield":
        action = "build"
        desk_lane = "project"
        one = map_filled(answers, "defi_one_pain")
        last = map_filled(answers, "defi_last_action")
        pay = map_filled(answers, "defi_pay")
        last_val = _norm_title(map_value(answers, "defi_last_action") or "")
        recent = any(x in last_val for x in ("this week", "this month"))
        pay_val = _norm_title(map_value(answers, "defi_pay") or "")
        pays = pay and ("prepay" in pay_val or "waitlist" in pay_val)
        if one and (recent or pays):
            tag = "defi_slate"
            tier = strength_tier(True, pays or recent or has_boost)
            strength_note = "ONE yield pain + action/pay"
        elif one or last:
            tag = "defi_slate"
            tier = "intro_eligible" if one else "thin"
            strength_note = "yield signal thin"
        else:
            tag = "defi_weak"
            tier = "thin"
            strength_note = "appetite only"
        signal = one_line_from_maps(answers, ["defi_one_pain", "defi_pay", "defi_last_action", "defi_inverse"]) or one_line_signal_fallback(answers, "build")

    elif slug == "pulse_products":
        action = "build"
        desk_lane = "project"
        weekly = map_filled(answers, "products_weekly")
        abandon = map_filled(answers, "products_abandon")
        pay = map_filled(answers, "products_pay")
        promote = map_filled(answers, "products_promote")
        pay_val = _norm_title(map_value(answers, "products_pay") or "")
        pays = pay and ("pay" in pay_val or "waitlist" in pay_val)
        if weekly and (abandon or pay or promote):
            tag = "products_use"
            tier = strength_tier(True, pays or has_boost)
            strength_note = "weekly use + gap/abandon"
        elif weekly or promote:
            tag = "products_use"
            tier = "intro_eligible" if weekly else "thin"
            strength_note = "product signal"
        else:
            tag = "products_weak"
            tier = "thin"
            strength_note = "ratings only"
        signal = one_line_from_maps(
            answers, ["products_weekly", "products_abandon", "products_pay", "products_promote", "products_inverse"]
        ) or one_line_signal_fallback(answers, "build")

    elif action == "build" or slug == "demand":
        action = "build"
        desk_lane = "project"
        one = map_filled(answers, "demand_one_tool")
        prepay = map_filled(answers, "demand_prepay")
        paid = map_filled(answers, "demand_paid")
        prepay_val = _norm_title(map_value(answers, "demand_prepay") or "")
        wishlist_only = has_demand and not one and not prepay and not paid
        if has_demote and not one:
            tag = "demoted"
            tier = "thin"
            strength_note = "leave-alone / refuse outweighs thin want"
        elif one and (prepay or paid):
            tag = "build_slate"
            strong = "prepay" in prepay_val or paid or has_boost
            tier = strength_tier(True, strong)
            strength_note = "ONE tool + revealed pref"
        elif one:
            tag = "build_slate"
            tier = "thin" if wishlist_only else "intro_eligible"
            strength_note = "ONE tool (no prepay yet)"
        elif has_demand:
            tag = "build_weak"
            tier = "thin"
            strength_note = "wishlist / gap only"
        else:
            tag = "build_empty"
            tier = "thin"
            strength_note = "no build signal"
        signal = one_line_from_maps(answers, ["demand_one_tool", "demand_prepay", "demand_paid", "demand"]) or one_line_signal_fallback(answers, "build")

    elif action == "project":
        triage = project_triage(answers)
        tag = triage
        desk_lane = "project"
        has_name = map_filled(answers, "project_name") or map_filled(answers, "project_unblock")
        if triage == "theater":
            tier = "thin"
            strength_note = "idea theater — park unless proof appears"
        elif triage == "corpse":
            tier = "thin"
            strength_note = "corpse — default park lean"
            # stay on project lane for human park button
        elif triage in ("customer", "partner"):
            strong = map_filled(answers, "project_pay") or map_filled(answers, "project_bus") or has_boost
            tier = strength_tier(has_name or map_filled(answers, "project_last_use"), strong)
            strength_note = f"triage={triage}"
        else:
            tier = "thin"
            strength_note = f"triage={triage}"
        if not reachable and triage in ("customer", "partner"):
            strength_note += "; insight-only (no handle)"
            if tier == "strong":
                tier = "intro_eligible"
        signal = one_line_from_maps(
            answers, ["project_unblock", "project_want", "project_last_use", "project_name", "project_kill"]
        ) or one_line_signal_fallback(answers, "project")

    elif action == "film":
        desk_lane = "film"
        one = map_filled(answers, "film_one")
        revealed = map_filled(answers, "film_finished") or map_filled(answers, "film_rage")
        wait = map_filled(answers, "film_waitlist") or map_filled(answers, "film_pay")
        gaps = map_filled(answers, "film_gaps")
        if one and (revealed or wait):
            tag = "film_slate"
            tier = strength_tier(True, wait or has_boost)
            strength_note = "ONE explainer + revealed/waitlist"
        elif one or (gaps and revealed):
            tag = "film_slate"
            tier = "intro_eligible" if one else "thin"
            strength_note = "ONE explainer" if one else "gaps + watch behavior"
        elif gaps:
            tag = "film_weak"
            tier = "thin"
            strength_note = "gaps only"
        else:
            tag = "film_empty"
            tier = "thin"
            strength_note = "no film signal"
        signal = one_line_from_maps(answers, ["film_one", "film_waitlist", "film_finished", "film_rage", "film_gaps"]) or one_line_signal_fallback(answers, "film")

    elif action == "class":
        desk_lane = "class"
        one = map_filled(answers, "class_one")
        outcome = map_filled(answers, "class_outcome")
        show = map_filled(answers, "class_show_up") or map_filled(answers, "class_finished")
        prepay = map_filled(answers, "class_prepay")
        teach = map_filled(answers, "class_teach") or (hat in ("teaching", "both") if hat else False)
        if hat == "teaching" and teach:
            tag = "class_teacher"
            tier = strength_tier(True, has_boost)
            strength_note = "teacher supply"
        elif one and (outcome or show or prepay):
            tag = "class_slate"
            tier = strength_tier(True, prepay or show or has_boost)
            strength_note = "ONE class + show-up/money"
        elif one:
            tag = "class_slate"
            tier = "thin"
            strength_note = "ONE class (weak commitment)"
        elif teach:
            tag = "class_teacher"
            tier = "thin"
            strength_note = "can teach — thin without hat/proof"
        else:
            tag = "class_weak"
            tier = "thin"
            strength_note = "no class spine"
        signal = one_line_from_maps(
            answers, ["class_one", "class_outcome", "class_prepay", "class_show_up", "class_teach"]
        ) or one_line_signal_fallback(answers, "class")

    else:
        # other specialty lanes → build feed
        if action == "build":
            desk_lane = "project"
            tag = "lane_feed"
            tier = strength_tier(has_demand, has_boost)
            strength_note = "specialty → build feed"
            signal = one_line_signal_fallback(answers, "build")
        else:
            tier = "park"
            desk_lane = "park"
            action = "park"
            tag = "park"
            strength_note = "no lane"
            signal = one_line_signal_fallback(answers, "park")

    if str(payload.get("forcePark") or "").lower() in ("1", "true", "yes"):
        tier = "park"
        action = "park"
        desk_lane = "park"
        tag = "force_park"

    join = payload.get("joinKey")
    if not join:
        for c in ("email", "x", "telegram", "discord"):
            # prefer title aliases
            aliases = ((RUBRIC.get("reachable") or {}).get("title_aliases") or {}).get(c) or []
            for a in aliases:
                if filled(answers, a):
                    join = answers[a]
                    break
            if join:
                break
            if filled(answers, c):
                join = answers[c]
                break

    intro_eligible = desk_lane == "intro" and tier in ("intro_eligible", "strong")

    return {
        "tier": tier,
        "tier_note": RUBRIC["tiers"].get(tier, ""),
        "action": action,
        "desk_lane": desk_lane,
        "tag": tag,
        "strength": strength_note,
        "signal": signal or "(no signal)",
        "joinKey": join,
        "newsletter": newsletter_opt_in(answers),
        "intro_ready": ready,
        "education_hat": hat,
        "flags": {
            "reachable": reachable,
            "channels": channels,
            "has_demand": has_demand,
            "has_supply": has_supply,
            "has_availability": has_avail,
            "has_boost": has_boost,
            "has_demote": has_demote,
            "form_slug": slug,
        },
        "intro_eligible": intro_eligible,
    }


def one_line_signal_fallback(answers: dict, action: str) -> str:
    for k, v in answers.items():
        if not str(v or "").strip() and not (isinstance(v, list) and v):
            continue
        nk = _norm_title(k)
        if nk in ("email", "x", "telegram", "discord", "timestamp") or "newsletter" in nk:
            continue
        val = ", ".join(str(x) for x in v) if isinstance(v, list) else str(v)
        return f"{k}: {val[:80]}"
    return "(no signal)"


def primary_form_id(payload: dict) -> str | None:
    if payload.get("formId"):
        return str(payload["formId"])
    forms = payload.get("forms") or []
    if forms and isinstance(forms[0], dict):
        return forms[0].get("id") or forms[0].get("short") or forms[0].get("formId")
    return payload.get("id") or payload.get("short")


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: score-snapshot.py <packet.json> [more.json...]", file=sys.stderr)
        return 2
    for arg in sys.argv[1:]:
        path = Path(arg)
        data = json.loads(path.read_text(encoding="utf-8"))
        result = score(data)
        out = {
            "file": str(path),
            "formId": data.get("formId") or primary_form_id(data),
            "submittedAt": data.get("submittedAt"),
            **result,
        }
        print(json.dumps(out, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
