export interface ModuleSection {
  id: string;
  title: string;
  duration: string;
  content: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  estimatedTime: string;
  sections: ModuleSection[];
}

export const MODULES_DATA: Module[] = [
  {
    id: "alcohol-science",
    title: "The Science of Alcohol Dependence",
    description: "Understanding the brain science behind addiction and recovery",
    icon: "brain",
    color: "#3B82F6",
    category: "Science",
    estimatedTime: "10 min read",
    sections: [
      {
        id: "overview",
        title: "Quick Overview",
        duration: "2 min",
        content: `Alcohol dependence isn't a character flaw—it's a learn‑and‑rewire process inside the brain's reward system. Repeated drinking teaches your neurons that alcohol = big dopamine spike (pleasure + stress relief). Over time the brain:

• Turns down its own dopamine faucet (tolerance).
• Cranks up stress signals when alcohol is absent (withdrawal).
• Flags every sip, smell, and social cue as a shortcut back to relief (cravings).

**Result:** what started as a choice becomes a strong biological drive.`
      },
      {
        id: "reward-pathway",
        title: "The Reward Pathway in Plain English",
        duration: "3 min",
        content: `## How Your Brain Responds to Alcohol

**Dopamine:** Says "That felt good—do it again."
*What alcohol does:* Alcohol releases a surge, training the brain to chase the buzz.

**GABA:** Calms nerves, slows things down.
*What alcohol does:* Alcohol turbo‑charges GABA, producing relaxation and reduced anxiety.

**Glutamate:** Keeps you alert and helps form memories.
*What alcohol does:* Alcohol blocks glutamate, so thinking and memory get fuzzy.

**Stress Peptides (CRF, dynorphin):** Kick in during danger to make you uneasy so you act.
*What alcohol does:* When alcohol leaves the system, these ramp up, producing anxiety, irritability, and craving.

After hundreds of cycles your brain "expects" alcohol to keep chemicals balanced. Without it you feel flat, edgy, or unable to enjoy normal pleasures—classic withdrawal.`
      },
      {
        id: "tolerance-withdrawal",
        title: "Tolerance & Withdrawal: Two Sides of the Same Coin",
        duration: "2 min",
        content: `## Tolerance

• Your first drinks overwhelm the brain—big dopamine spike.
• To protect itself, the brain cuts back dopamine receptors and boosts glutamate.
• You need more alcohol just to reach the old buzz ("chasing the high").

## Withdrawal

• When drinking stops, the brain is now dopamine‑poor and glutamate‑rich.
• **Symptoms:** anxiety, shaky hands, sweating, poor sleep, low mood.
• **Peak discomfort:** 24‑72 hours for most people, but cravings can linger for weeks.

Think of it as a seesaw: alcohol sits on one end. Over months the brain piles bricks on the other end (adaptations). Remove alcohol abruptly and the seesaw slams down.`
      },
      {
        id: "cravings",
        title: "Why Cravings Feel So Strong",
        duration: "2 min",
        content: `Your brain's learning center (amygdala + hippocampus) glues alcohol to cues:

• Friday 5 p.m.
• The clink of a glass
• A certain friend group
• Stress after work

When any cue appears, the brain fast‑forwards a prediction: "Relief is coming!" This prediction triggers dopamine in advance, creating a physical urge. It's not weak willpower—it's conditioned chemistry.

**Good news:** The same learning system can unlearn. Each time you ride out a craving without drinking, the cue‑dopamine link weakens (extinction).`
      },
      {
        id: "healing-timeline",
        title: "Healing Timeline",
        duration: "1 min",
        content: `## What to Expect During Recovery

**Hour 0‑72:** Dopamine low, stress chemicals high → withdrawal symptoms peak, sleep disturbed.

**Week 1‑2:** Dopamine levels start normalizing; mood still swings; cravings flare around triggers.

**Month 1‑3:** Receptor balance improves; better sleep, focus, and energy; cravings less frequent.

**Month 3‑12:** Grey‑matter volume in reward areas rebounds; stress circuits quiet; pleasure from normal life returns.

Progress isn't linear—expect good and bad days. Tracking mood, sleep, and cravings helps you see the overall upward trend.`
      },
      {
        id: "key-takeaways",
        title: "Key Takeaways",
        duration: "1 min",
        content: `## Remember These Important Points

• **Dependence is brain adaptation, not moral failure.**
• **Tolerance and withdrawal** are two halves of the same adaptation process.
• **Cravings** come from cue‑triggered dopamine surges—they fade with repeated non‑drinking experiences.
• **Neuro‑recovery** begins within days and continues for months; every alcohol‑free stretch accelerates healing.`
      },
      {
        id: "action-steps",
        title: "Action Steps",
        duration: "1 min",
        content: `## Practical Steps for Your Recovery

**Log Your Triggers:** Note time, place, emotion when cravings hit.

**Plan a Craving‑Buster:** Deep breathing, phone a friend, 5‑minute walk.

**Celebrate Micro‑Wins:** Each cue resisted is a neural "un‑learning" session.

**Fuel Recovery:** Prioritize sleep, balanced meals, and moderate exercise to boost natural dopamine.`
      },
      {
        id: "glossary",
        title: "Fast Glossary",
        duration: "1 min",
        content: `## Key Terms to Remember

**Dopamine:** Feel‑good messenger that teaches repeat behavior.

**GABA:** Calming messenger; alcohol mimics it.

**Glutamate:** Excitatory messenger for alertness and memory.

**Tolerance:** Needing more alcohol for the same effect.

**Withdrawal:** Discomfort when alcohol leaves the system.

**Cue:** Any sight, smell, or feeling associated with drinking.`
      }
    ]
  },
  {
    id: "measuring-baseline",
    title: "Measuring Your Baseline",
    description: "A judgment-free snapshot of your drinking patterns to guide your recovery",
    icon: "chart-line",
    color: "#10B981",
    category: "Assessment",
    estimatedTime: "12 min read",
    sections: [
      {
        id: "why-baseline-matters",
        title: "Why a Baseline Matters",
        duration: "1 min",
        content: `"You can't steer a boat without a starting point on the map."

Most people underestimate their drinking by 20–40%. Writing down real numbers:

• **Reveals hidden patterns** (e.g., "I only binge on Fridays" or "stress = wine").
• **Sets a concrete starting line**—watch the numbers shrink as you cut back.
• **Guides safer tapering:** heavy, steady drinkers often need medical advice.`
      },
      {
        id: "four-metrics",
        title: "The Four Metrics to Track",
        duration: "2 min",
        content: `## What to Record and Why

**Units / Standard Drinks**
*What to record:* Count every beer, shot, or glass in standard‑drink units.
*Why it matters:* Shows total alcohol load on the body.

**Frequency**
*What to record:* Days per week you drink anything.
*Why it matters:* Highlights habit vs. occasional use.

**Max Single‑Session Intake**
*What to record:* Largest number of drinks in one sitting.
*Why it matters:* Flags binge episodes (riskier for health and relapse).

**Context & Mood**
*What to record:* Where, with whom, and how you felt before drinking.
*Why it matters:* Exposes emotional triggers and high‑risk situations.

## Quick Standard‑Drink Reference

**Regular beer:** 12 oz / 355 mL (5% ABV) = 1 drink
**Craft/strong beer:** 8‑9 oz (7% ABV) = 1 drink
**Wine:** 5 oz / 150 mL (12% ABV) = 1 drink
**Spirits:** 1.5 oz / 45 mL (40% ABV) = 1 drink`
      },
      {
        id: "tracking-tools",
        title: "Simple Tracking Tools",
        duration: "3 min",
        content: `## Paper & Pen Log
Print a one‑week grid and keep it in your wallet or on the fridge.

**Daily tracking format:**
Day | Drinks (#) | Place | With Whom | Mood Before | Notes

## Phone Notes or Spreadsheet
One line per drink: 
*2025‑07‑21 7 pm — 2 beers — patio with coworkers — relaxed*

## In‑App Tracker
Tap "Add Drink," choose quantity, context, and mood emoji; weekly stats auto‑generate.

**Pro tip:** Start simple with whatever method you'll actually use consistently.`
      },
      {
        id: "spotting-patterns",
        title: "Spotting Patterns",
        duration: "2 min",
        content: `After 7 days of logging, look for:

• **Clustered days** (e.g., Thu–Sat) → suggests social or weekend triggers.

• **High‑stress entries** ("angry," "anxious") → emotional coping pattern.

• **"Only one drink" days vs. binge spikes** → different strategies needed.

• **Solo drinking vs. group drinking** → social plans vs. self‑soothing.

These patterns will become your roadmap for targeted changes.`
      },
      {
        id: "interpreting-numbers",
        title: "Interpreting Your Numbers",
        duration: "2 min",
        content: `## Red Flags to Watch For

**> 14 drinks/week (men) or > 7/week (women)**
*Why important:* Above low‑risk guidelines—higher health risks.
*Example:* 3 beers/night × 5 nights = 15.

**≥ 4 (women) / 5 (men) in one sitting**
*Why important:* Binge threshold—spikes blood alcohol, withdrawal risk.
*Example:* 6 cocktails at party.

**Daily drinking**
*Why important:* Physical dependence likely—taper slowly, consider medical consult.
*Example:* "I never skip my evening wine."

These are reference points, not legalistic rules—use them to set realistic first goals.`
      },
      {
        id: "setting-targets",
        title: "Setting Your First Target",
        duration: "1 min",
        content: `## Pick One Lever
Lower total weekly units or add alcohol‑free days.

## Set a SMART Goal
**Example:** "I'll limit myself to 10 drinks next week and skip Tuesdays & Thursdays."

## Log Again
Track your progress to see improvement over time.

Start small and build momentum—sustainable change beats perfection.`
      },
      {
        id: "action-plan",
        title: "Action Plan",
        duration: "1 min",
        content: `## Your Step-by-Step Guide

**Tonight:** Print or open tracker; log every drink starting now. *(2 min)*

**After 7 days:** Review totals; circle biggest trigger day. *(5 min)*

**Week 2:** Set and test your first reduction goal. *(1 min)*

**Week 3+:** Combine with trigger management strategies. *(Ongoing)*`
      },
      {
        id: "fast-tips",
        title: "Fast Tips",
        duration: "1 min",
        content: `## Pro Tips for Better Tracking

**Measure, don't guess:** Pour wine into a measuring cup once—eye‑openers!

**Photo log:** Snap each drink; your gallery reveals quantity at a glance.

**Color‑code moods:** Green = happy, Yellow = neutral, Red = stressed—patterns pop.

**Share with a buddy:** Accountability doubles success odds.`
      },
      {
        id: "key-takeaways-baseline",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **A baseline turns fuzzy feelings into clear data.**

• **Track units, frequency, binges, and context** for at least one week.

• **Use the insights** to craft specific, achievable cut‑back goals.

• **Awareness precedes control**—knowing the numbers makes change concrete.`
      }
    ]
  },
  {
    id: "identifying-triggers",
    title: "Identifying Personal Triggers",
    description: "Pinpoint the when, where, and why behind every urge to see cravings coming",
    icon: "target",
    color: "#F59E0B",
    category: "Strategy",
    estimatedTime: "6 min read",
    sections: [
      {
        id: "why-trigger-mapping",
        title: "Why Trigger‑Mapping Matters",
        duration: "1 min",
        content: `Cravings are rarely random. They pop up when a cue tells your brain, "Alcohol would fix this." If you can spot the cue early, you can choose a different response.

Understanding your triggers gives you the power to intercept cravings before they become overwhelming urges.`
      },
      {
        id: "five-trigger-buckets",
        title: "The Five Trigger Buckets",
        duration: "2 min",
        content: `## Situational Triggers
**Typical Examples:** Friday happy hour, sports events, cooking dinner
**What to Watch For:** Specific times or routines

## Social Triggers  
**Typical Examples:** Friends who drink, family gatherings, dating apps
**What to Watch For:** People whose presence = alcohol

## Emotional Triggers
**Typical Examples:** Stress, boredom, celebration, loneliness
**What to Watch For:** Sudden mood shifts

## Environmental Triggers
**Typical Examples:** Walking past the liquor aisle, the smell of beer
**What to Watch For:** Sights, sounds, or smells

## Physical Triggers
**Typical Examples:** Fatigue, hunger, dehydration, sugar crash
**What to Watch For:** Body sensations that mimic craving`
      },
      {
        id: "trigger-mapping-exercise",
        title: "The 5‑Minute Trigger‑Mapping Exercise",
        duration: "3 min",
        content: `Grab a sheet of paper or open your notes app. For each drink you had in the last week, answer these six prompts:

**When?** (date & time)

**Where?** (location)  

**With whom?** (alone, friend X, coworkers)

**What happened right before?** (argument, finished work, got paid)

**How did I feel?** (stressed 7/10, bored 5/10, happy 9/10)

**Body signals?** (hungry, tense shoulders, racing thoughts)

## Example Entry
**Drink #1:** Fri 8 pm | Pub | Alex & Sam | Long week | Stress 8 | Empty stomach

Create a simple table to track patterns across multiple drinking episodes.`
      },
      {
        id: "data-insights",
        title: "Turning Data into Insights",
        duration: "2 min",
        content: `After completing your mapping exercise, look for patterns:

• **Cluster similar rows** (e.g., "Every craving = after work + hunger").

• **Rank triggers by strength** (emotion 8–10 first).

• **Spot "combo triggers"** (stress and certain friend). These need extra planning.

The goal is to move from "I randomly want to drink" to "I can predict when cravings will hit."`
      },
      {
        id: "trigger-heat-map",
        title: "Create Your Trigger Heat Map",
        duration: "5 min",
        content: `## Optional Visual Exercise

Draw a simple grid:

**Time of Day | Low | Med | High**
Morning | | | 
Afternoon | | |
Evening | | |

Shade boxes where cravings hit hardest. Visually, you'll see the hot zones to guard first.

**Common hot zones:** Late evening, Sunday afternoons, payday, after stressful meetings.

This visual map helps you prepare defenses for your highest-risk times.`
      },
      {
        id: "response-plan",
        title: "First Response Plan",
        duration: "2 min",
        content: `For your top three triggers, write one go‑to replacement action:

## Example If-Then Plans

**Trigger:** Stress after work
**New Response:** 10‑min walk + playlist  
**Tools Needed:** Sneakers, earbuds

**Trigger:** Boredom 9‑10 pm
**New Response:** Call cousin, play mobile game
**Tools Needed:** Phone, charger

**Trigger:** Friday bar invite  
**New Response:** Suggest coffee shop
**Tools Needed:** Text friend, plan ahead

Store this "If‑Then" list in the app for one‑tap access when cravings hit.`
      },
      {
        id: "action-checklist",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Implementation Steps

✓ **Complete the 5‑minute mapping exercise today.**

✓ **Highlight your top three triggers.**

✓ **Write an If‑Then response for each.**

✓ **Review & update every Sunday night.** Triggers shift—keep the map current.

Consistency in tracking leads to clarity in patterns.`
      },
      {
        id: "key-takeaways-triggers",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **Triggers are predictable**; cravings feel random only when you don't track them.

• **Map when, where, who, emotion, body signal** for every drink or urge.

• **Focus on your strongest three triggers first**—quick wins build momentum.

• **A written If‑Then plan** turns insight into action when the next cue hits.

**Estimated read time:** ~6 minutes. Revisit this module whenever new triggers appear—awareness is the first layer of defense.`
      }
    ]
  },
  {
    id: "72-hour-detox",
    title: "The 72‑Hour Detox Window",
    description: "What your body and mind do during the first three alcohol‑free days",
    icon: "clock-time-three",
    color: "#DC2626",
    category: "Health",
    estimatedTime: "7 min read",
    sections: [
      {
        id: "safety-warning",
        title: "⚠️ First Things First",
        duration: "1 min",
        content: `## Important Safety Notice

If you've been drinking daily or heavily (> 8 drinks/day or > 14 drinks/week), **talk to a healthcare professional before you quit.**

Severe withdrawal (delirium tremens, seizures) can be life‑threatening and sometimes starts within this window.

**Your safety comes first.** This module is educational and not a substitute for medical advice.`
      },
      {
        id: "why-72-hours",
        title: "Why 72 Hours Is Pivotal",
        duration: "1 min",
        content: `**Peak withdrawal:** Most physical symptoms crest between 24‑72 hours.

**Neuro reset begins:** Dopamine and stress‑hormone "see‑saw" starts to rebalance.

**Psychological hurdle:** Early cravings + discomfort make this the riskiest period for relapse.

Get through it once and the curve gets noticeably easier. This is your most critical window—but also your biggest opportunity.`
      },
      {
        id: "timeline",
        title: "Hour‑by‑Hour Timeline",
        duration: "3 min",
        content: `## What to Expect

**0‑6 Hours**
*Physical:* Blood alcohol drops; mild shakiness; thirst
*Mental/Emotional:* Mild anxiety; "Did I really quit?" doubts

**6‑12 Hours**
*Physical:* Headache, sweating, tremor; heart rate ↑
*Mental/Emotional:* Irritability, restlessness

**12‑24 Hours**
*Physical:* Nausea, sleep trouble, appetite swings; BP ↑
*Mental/Emotional:* Cravings spike; mood dips; vivid dreams

**24‑48 Hours**
*Physical:* Peak tremor, chills, gastrointestinal upset; fatigue
*Mental/Emotional:* Heightened anxiety, "fight‑or‑flight" feelings

**48‑72 Hours**
*Physical:* Symptoms start easing for many; sweat, shakiness lessen
*Mental/Emotional:* Brain fog improves; hope rises—but "random" craving waves still pop up

**🚨 If you experience confusion, hallucinations, fever, or seizures, call emergency services immediately.**`
      },
      {
        id: "coping-toolkit",
        title: "Coping Toolkit for Each Phase",
        duration: "3 min",
        content: `## 0‑12 Hours: Hydration & Stability
**Focus:** Get stable and hydrated
**Quick Tactics:** 500 mL water + electrolyte powder; light snack; deep breathing every hour

## 12‑24 Hours: Sleep Support
**Focus:** Rest and recovery
**Quick Tactics:** Dark room, 4‑7‑8 breathing, gentle podcast; avoid caffeine after 2 p.m.

## 24‑48 Hours: Stress Regulation
**Focus:** Managing peak symptoms
**Quick Tactics:** 5‑min cold shower or face splash; "box" breathing; text a friend; short walk

## 48‑72 Hours: Re‑fuel & Motivate
**Focus:** Building momentum
**Quick Tactics:** Balanced meal (lean protein, veggies, complex carbs); write 3 benefits you've noticed; plan a small reward for 72‑hour mark`
      },
      {
        id: "red-flags",
        title: "Red‑Flag Checklist",
        duration: "1 min",
        content: `## Seek Medical Help NOW if you notice:

• **Heart rate > 120 bpm** lasting 30 min+

• **Uncontrollable shaking** or inability to stand

• **Visual or auditory hallucinations** ("seeing bugs," "hearing voices")

• **Severe confusion, agitation, or seizure activity**

• **Vomiting** that prevents fluid intake

**Don't wait—these symptoms require immediate medical attention.**`
      },
      {
        id: "nutrition-hydration",
        title: "Nutrition & Hydration Cheatsheet",
        duration: "1 min",
        content: `## Essential Nutrients for Recovery

**Fluids**
*Best Options:* Water + pinch of salt/sugar, electrolyte drinks
*Why:* Replace lost minerals, curb headache

**B‑vitamins**
*Best Options:* Whole‑grain toast, fortified cereal, B‑complex supplement
*Why:* Alcohol depletes B1 (thiamine) & others

**Magnesium**
*Best Options:* Nuts, seeds, spinach
*Why:* Calms nerves, reduces cramps

**Protein**
*Best Options:* Eggs, Greek yogurt, chicken, tofu
*Why:* Repairs tissues, stabilizes blood sugar`
      },
      {
        id: "mind-management",
        title: "Mind Management",
        duration: "2 min",
        content: `## Mental Coping Strategies

**Grounding drill:** 5‑4‑3‑2‑1 (name 5 things you see, 4 feel, 3 hear, 2 smell, 1 taste).

**Craving surf:** Picture the urge as a wave—note the rise, peak, and inevitable fall (≈ 20 min).

**Tiny goals:** "Make tea," "shower," "message friend." Checking boxes releases dopamine without alcohol.

These techniques help you stay present and ride out difficult moments.`
      },
      {
        id: "sleep-rescue",
        title: "Sleep Rescue Tips",
        duration: "1 min",
        content: `Sleep disruption is common during detox. Here's how to improve rest:

• **Keep the room cool** (18‑20 °C) and dark.

• **Stretch 5 min** or do gentle yoga to relax muscles.

• **If you can't sleep after 20 min,** get up and read a dull book under dim light—avoid screens.

• **Avoid caffeine** after 2 p.m.

• **Try 4-7-8 breathing:** Inhale 4, hold 7, exhale 8.`
      },
      {
        id: "victory-ritual",
        title: "72‑Hour Victory Ritual",
        duration: "30 sec",
        content: `Plan a healthy reward for crossing the 72-hour mark:

• New playlist
• Favorite takeaway meal  
• Sunrise walk with photos
• Posting a progress update in your support group

**Positive reinforcement cements the win.** You've earned this celebration.`
      },
      {
        id: "key-takeaways-detox",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **The first 72 hours bring the sharpest physical withdrawal** and strongest cravings.

• **Hydration, nutrition, deep‑breathing, and social contact** blunt symptoms.

• **Know the medical red flags**—safety first.

• **Survive this window once,** and momentum—and brain chemistry—shift in your favor.`
      },
      {
        id: "action-checklist-detox",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Prepare for Success

✓ **Stock up:** water, electrolytes, easy meals, B‑complex, magnesium.

✓ **Save emergency numbers:** doctor, local detox line, trusted friend.

✓ **Print or screenshot this module** for offline access.

✓ **Mark 72‑hour finish time** on your phone calendar and set a celebratory reminder.

**Estimated read time:** ~7 minutes. Return to this module whenever you or a friend start day 1—having a clear roadmap makes the roughest stretch manageable.`
      }
    ]
  },
  {
    id: "craving-buster-techniques",
    title: "Craving‑Buster Techniques",
    description: "Five quick methods you can do anywhere to ride out an urge until it passes",
    icon: "shield-check",
    color: "#7C3AED",
    category: "Tactics",
    estimatedTime: "5 min read",
    sections: [
      {
        id: "why-fast-tactics",
        title: "Why Fast Tactics Work",
        duration: "45 sec",
        content: `Most cravings peak within 15–20 minutes. A well‑timed, short activity keeps your brain occupied while the chemical wave crests and falls.

Think of these techniques as **mental surfboards**—they don't erase the wave; they let you glide over it.

The key is having these tools ready before you need them.`
      },
      {
        id: "five-pack-toolkit",
        title: "The Five‑Pack Toolkit",
        duration: "5 min",
        content: `## 1. Urge Surfing
**30‑Second How‑To:**
1) Close eyes, find where the urge "lives" (throat, chest, head).
2) Describe the sensation—tight, warm, buzzing.
3) Breathe and watch it change like a tide.

**Why It Helps:** Shifts focus from reaction to observation, weakening the urge's grip.

## 2. 5‑4‑3‑2‑1 Grounding
**30‑Second How‑To:**
Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste. Go slow.

**Why It Helps:** Anchors you in the present, lowering anxiety and interrupting autopilot drinking.

## 3. 30‑for‑30 Move
**30‑Second How‑To:**
Do any movement for 30 seconds: jumping jacks, push‑ups, brisk stair walk.

**Why It Helps:** Spikes endorphins and distracts the mid‑brain that's screaming for alcohol.

## 4. Ice‑Cube Grip
**30‑Second How‑To:**
Hold an ice cube (or run cold water over wrists) until the urge eases.

**Why It Helps:** Intense but harmless physical sensation overrides craving signals.

## 5. Delay & Distract Call
**30‑Second How‑To:**
Text or call a support person; pledge "Talk me out of it for 10 minutes."

**Why It Helps:** Social accountability + conversation length often outlast the craving window.`
      },
      {
        id: "quick-pick-flowchart",
        title: "Quick‑Pick Flowchart",
        duration: "1 min",
        content: `## When Craving Hits → Choose Your Tactic

**Is a friend available?**
• **YES →** #5 Delay & Distract Call
• **NO →** Need to stay seated?
  • **YES →** #1 Urge Surfing OR #2 5‑4‑3‑2‑1
  • **NO →** #3 30‑for‑30 Move OR #4 Ice‑Cube Grip

**Pro tip:** Screenshot this flowchart and keep it in your phone's photo roll for instant access.`
      },
      {
        id: "practice-drill",
        title: "2‑Minute Practice Drill",
        duration: "2 min",
        content: `## Practice Makes Perfect

**Step 1:** Choose your top two tactics (e.g., Urge Surfing + 30‑for‑30).

**Step 2:** Set a 2‑minute timer and rehearse each now, even without a craving.

**Step 3:** Repeat this practice weekly.

**Why practice matters:** Muscle memory makes them easier to trigger when the real urge arrives. When you're in crisis mode, you want these responses to be automatic.`
      },
      {
        id: "combining-tactics",
        title: "Combining Tactics for Tough Waves",
        duration: "1 min",
        content: `For particularly strong cravings, try stacking techniques:

## Example Stack:
1. **Urge Surfing** (90 sec) 
2. **30‑for‑30 Move**
3. **Sip water**
4. **5‑4‑3‑2‑1 Grounding**

**Layering keeps the mind hopping** until the peak passes. Switch tactics if one isn't working—the goal is to outlast the wave, not perfect any single technique.`
      },
      {
        id: "action-checklist-cravings",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Implementation Plan

**Today:**
✓ Save flowchart image to your phone
✓ Practice 2 tactics for 2 minutes each

**Next Craving:**
✓ Run chosen tactic for full 2 min before deciding on a drink

**Weekly Review:**
✓ Note which tactics worked best
✓ Swap in new ones if needed

**Remember:** Every technique gets stronger with practice.`
      },
      {
        id: "key-takeaways-cravings",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **Cravings crest fast**—15‑20 minutes is your target to outlast.

• **Pick 2 go‑to tactics** and practice them before you need them.

• **Stack or switch tactics** if the urge feels stubborn.

• **Every craving conquered** is a neural "un‑learning" session—celebrate the win.

**Estimated read time:** ~5 minutes. Keep this module handy; quick action beats overthinking when the urge sneaks up.`
      }
    ]
  },
  {
    id: "building-support-network",
    title: "Building a Support Network",
    description: "Rally friends, family, mentors, and online allies without awkward confessions",
    icon: "account-group",
    color: "#059669",
    category: "Community",
    estimatedTime: "8 min read",
    sections: [
      {
        id: "support-vs-willpower",
        title: "Why Support Beats Willpower",
        duration: "1 min",
        content: `Research shows that people who lean on at least one accountability partner are **2‑3× more likely to stay alcohol‑free for six months.**

Humans are wired for connection; sharing the load lightens cravings and lifts mood.

Recovery isn't a solo journey—it's a team sport where everyone wins.`
      },
      {
        id: "four-support-roles",
        title: "The Four Support Roles",
        duration: "2 min",
        content: `## Cheerleader
**What They Do:** Celebrates milestones, sends encouraging texts.
**Ideal Person:** Close friend, sibling

## Reality‑Check
**What They Do:** Calls you out, reminds you why you quit.
**Ideal Person:** Mentor, therapist, sponsor

## Activity Buddy
**What They Do:** Joins you for walks, gym, movies—alcohol‑free fun.
**Ideal Person:** Coworker, fitness pal

## Shared‑Journey Peer
**What They Do:** Someone quitting too; swap tips and vent.
**Ideal Person:** Online forum member, local group participant

**Important:** One person can fill more than one role, but aim for at least two different humans so no single relationship carries all the weight.`
      },
      {
        id: "starter-script",
        title: "Starter Script: How to Ask for Help",
        duration: "2 min",
        content: `Feel weird bringing it up? Copy‑paste and tweak:

## The Script
*"Hey [Name], I'm taking a break from alcohol for my health. I'd love your support—could you text me a quick '👍' when I hit my first week? No pressure if it's too much; just thought I'd ask."*

## Key Elements:
• **Brief context** ("for my health")
• **Specific, low‑effort request** (a "👍" at one‑week)
• **Opt‑out clause** (reduces awkwardness)

This approach makes it easy for people to say yes without feeling overwhelmed by responsibility.`
      },
      {
        id: "choosing-right-people",
        title: "Choosing the Right People",
        duration: "1 min",
        content: `## Green Flags ✅
• Respects boundaries
• Listens without judgment
• Keeps things private

## Red Flags ❌
• Heavy drinker who jokes about quitting
• Downplays your goals ("Just have one")
• Shares your story without asking

**Important note:** If a favorite person lands in the red‑flag column, keep them as a friend—but not as a support‑net anchor.`
      },
      {
        id: "online-communities",
        title: "Tapping Online Communities",
        duration: "2 min",
        content: `## Reddit r/stopdrinking
**How to Engage:** Daily check‑ins, milestone "badge" posts
**Pro Tip:** Sort by New to find fresh quitters & comment support

## Discord Quit‑Drinking Servers
**How to Engage:** Voice channels for craving emergencies
**Pro Tip:** Mute off‑topic channels to avoid overwhelm

## SMART Recovery Meetings (Zoom)
**How to Engage:** Science‑based group sessions
**Pro Tip:** Try one meeting as a "guest"—no obligation to speak

## Facebook Private Groups
**How to Engage:** Post wins, ask questions
**Pro Tip:** Use an alt profile if privacy concerns you

**Remember:** Online ≠ anonymous—share only what you're comfortable with.`
      },
      {
        id: "boundaries-expectations",
        title: "Setting Boundaries & Expectations",
        duration: "2 min",
        content: `Clear expectations protect relationships from burnout and keep support positive.

## Time Commitment
*"Could we chat once each Sunday for 10 minutes?"*

## Preferred Contact
Text, call, or in‑person? Match both schedules.

## SOS Plan
Agree on a code word ("blue") that signals you need a quick response.

## Privacy Limits
Clarify what stays between you two versus what can be shared.

**Why this matters:** Boundaries create sustainable support relationships that last long-term.`
      },
      {
        id: "maintaining-connections",
        title: "Maintenance: Keeping Connections Healthy",
        duration: "1 min",
        content: `## Give Back
Ask their news—support is a two‑way street.

## Celebrate Together
Share small wins ("14 days!") and thank them.

## Rotate Roles
If someone feels drained, swap tasks or add new allies.

**Remember:** Healthy support relationships are mutual and evolving.`
      },
      {
        id: "action-checklist-support",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Implementation Timeline

**Today:** List 3 potential supporters (Cheerleader, Reality‑Check, Buddy). *(5 min)*

**Tonight:** Send one starter script text. *(2 min)*

**This Week:** Join an online group & post an intro. *(10 min)*

**Weekly:** Schedule a brief check‑in (call or coffee). *(10 min)*

**Monthly:** Review roles—add or adjust as needed. *(5 min)*

Building support is an ongoing process, not a one-time task.`
      },
      {
        id: "key-takeaways-support",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **A multi‑person net beats lone willpower.**

• **Use a clear, low‑pressure ask** to recruit supporters.

• **Match people to specific roles**—cheerleader, reality‑check, activity buddy, peer.

• **Boundaries keep help helpful**; revisit them regularly.

**Estimated read time:** ~8 minutes. Support networks take time to build but become invaluable allies in your recovery journey.`
      }
    ]
  },
  {
    id: "alcohol-mental-health",
    title: "Alcohol and Mental Health",
    description: "How anxiety, depression, and drinking amplify each other—plus ways to break the loop",
    icon: "head-heart",
    color: "#8B5CF6",
    category: "Wellness",
    estimatedTime: "7 min read",
    sections: [
      {
        id: "two-way-street",
        title: "The Two‑Way Street",
        duration: "1 min",
        content: `**Self‑medication trap:** Many people drink to dull stress or low mood.

**Rebound effect:** Alcohol's temporary calm is followed by a neurochemical backlash—higher cortisol, lower serotonin—worsening anxiety and depression the next day.

**Result:** A vicious cycle where distress → drinking → stronger distress.

Understanding this pattern is the first step to breaking free from it.`
      },
      {
        id: "brain-chemistry",
        title: "Brain Chemistry in Plain English",
        duration: "2 min",
        content: `## How Alcohol Affects Your Mental State

**GABA (Calming System)**
*Normal Role:* Calms nerves
*Alcohol's Effect:* Spike → relaxation
*12‑24h After:* Rebound drop → jittery, on edge

**Glutamate (Alert System)**
*Normal Role:* Keeps you alert
*Alcohol's Effect:* Suppressed → slower thinking
*12‑24h After:* Surges → restlessness, racing thoughts

**Serotonin (Mood Stability)**
*Normal Role:* Mood stability
*Alcohol's Effect:* Brief bump
*12‑24h After:* Dip → low mood, irritability

**Dopamine (Motivation)**
*Normal Role:* Motivation, pleasure
*Alcohol's Effect:* Big release
*12‑24h After:* Depletion → anhedonia (nothing feels fun)

**Cortisol (Stress Hormone)**
*Normal Role:* Stress response
*Alcohol's Effect:* ↓ during buzz
*12‑24h After:* ↑ above baseline → anxiety, poor sleep`
      },
      {
        id: "warning-signs",
        title: "Mental‑Health Warning Signs",
        duration: "1 min",
        content: `Watch for these patterns that suggest alcohol is affecting your mental health:

• **Morning dread:** Waking with tight chest, regret, or shame.

• **Emotional flatline:** Activities you used to enjoy feel bland.

• **Rumination loop:** Spinning thoughts after a night of drinking.

• **"Why bother?" mindset:** Growing apathy toward work or self‑care.

**If these show up most days, consider professional help (therapist, GP).**`
      },
      {
        id: "breaking-cycle-plan",
        title: "Breaking the Cycle: 4‑Step Plan",
        duration: "3 min",
        content: `## Step 1: Track Mood vs. Drinks
**What to Do:** Log anxiety (0‑10) & depression (0‑10) AM + PM
**Practical Tips:** Use a simple 2‑column note; patterns appear fast.

## Step 2: Micro‑Reductions
**What to Do:** Cut 1–2 drinks or add 2 dry days each week
**Practical Tips:** Even small drops can lower cortisol within a week.

## Step 3: Swap Coping Tools
**What to Do:** Replace "drink to relax" with quick de‑stress methods
**Practical Tips:** Try 10‑min brisk walk, 4‑7‑8 breathing, or guided meditation app.

## Step 4: Professional Allies
**What to Do:** CBT, medication check, or support groups
**Practical Tips:** Tell your provider you're changing drinking—dosages may adjust.`
      },
      {
        id: "anxiety-evening-routine",
        title: "Anxiety‑Friendly Evening Routine",
        duration: "2 min",
        content: `Create a calming evening routine to replace alcohol-based relaxation:

## Off‑Screen Hour
Power down blue‑light devices 60 min before bed.

## Warm‑Cool Contrast
Warm shower → cool bedroom (18 °C).

## Mind Dump
5‑minute journal; list 3 worries + next action.

## Box Breathing
In‑4, hold‑4, out‑4, hold‑4 × 10 cycles.

## Non‑Alcohol Drink
Herbal tea, sparkling water with citrus.

This routine naturally reduces cortisol and prepares your body for restorative sleep.`
      },
      {
        id: "depression-morning-stack",
        title: "Depression‑Buster Morning Stack",
        duration: "1 min",
        content: `Start your day with mood-boosting activities:

• **Sunlight** within 30 min of waking (window or brief walk).

• **Protein + complex carb breakfast** (eggs & whole‑grain toast).

• **Mini‑goal:** One task you can finish in 10 min—quick dopamine win.

**Remember:** Consistency beats intensity; small uplifts compound over time.`
      },
      {
        id: "medication-interactions",
        title: "Medication & Alcohol Interactions",
        duration: "1 min",
        content: `## Common Mental Health Medications and Alcohol Risks

**SSRIs (Sertraline, Fluoxetine)**
*Risk:* Worsened sedation, mood swings

**Benzodiazepines (Xanax, Ativan)**
*Risk:* Dangerous respiratory depression

**Sleep Aids (Z‑drugs like Zopiclone)**
*Risk:* Blackouts, memory gaps

**ADHD Meds (Adderall, Vyvanse)**
*Risk:* Heart strain, increased impulsivity

**⚠️ Always consult your prescriber before changing drinking patterns.**`
      },
      {
        id: "action-checklist-mental-health",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Mental Health Recovery Plan

**Today:** Start mood‑vs‑drinks log (AM+PM scores). *(2 min)*

**Tonight:** Replace last drink with anxiety‑friendly evening routine. *(20 min)*

**This Week:** Schedule a therapy or GP appointment. *(5 min)*

**Weekly:** Review mood trend; adjust drinking goal. *(5 min)*

Small, consistent actions create lasting mental health improvements.`
      },
      {
        id: "key-takeaways-mental-health",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **Alcohol temporarily masks** but ultimately worsens anxiety and depression.

• **Neurochemical rebounds** (cortisol ↑, serotonin ↓) drive the cycle.

• **Tracking mood alongside intake** reveals clear cause‑effect lines.

• **Small drinking reductions + alternative coping skills** yield mood gains within days.

• **Professional guidance** accelerates recovery and safeguards medication interactions.

**Estimated read time:** ~7 minutes. Refer back whenever mood dips tempt you to reach for a drink—the data and tools here offer a healthier lift.`
      }
    ]
  },
  {
    id: "healthy-reward-systems",
    title: "Healthy Reward Systems",
    description: "Replace alcohol's dopamine spike with exercise, hobbies, and micro-celebrations",
    icon: "trophy",
    color: "#F59E0B",
    category: "Lifestyle",
    estimatedTime: "6 min read",
    sections: [
      {
        id: "why-rewards-matter",
        title: "Why Rewards Matter",
        duration: "1 min",
        content: `Quitting isn't just subtracting alcohol; it's adding satisfying replacements so your brain still gets its "feel‑good" chemistry.

Well‑timed healthy rewards:

• **Raise dopamine and endorphins naturally.**
• **Teach the brain that non‑alcohol activities = pleasure.**
• **Reduce relapse risk by filling the "fun gap."**

The key is creating positive associations with healthy behaviors.`
      },
      {
        id: "brain-chemistry-primer",
        title: "Fast Brain Chemistry Primer",
        duration: "1 min",
        content: `## Brain Chemicals: Alcohol vs. Healthy Alternatives

**Dopamine**
*Alcohol's Shortcut:* Big surge, then crash
*Healthy Swap:* Exercise "after‑glow," novel hobbies

**Endorphins**
*Alcohol's Shortcut:* Release during buzz
*Healthy Swap:* Laughter, cold‑water face splash

**Oxytocin**
*Alcohol's Shortcut:* Brief bonding in social drinking
*Healthy Swap:* Petting a dog, sincere compliments

**Serotonin**
*Alcohol's Shortcut:* Temporary lift
*Healthy Swap:* Sunlight, gratitude journaling

**The goal:** Frequent mini‑hits, not one giant spike.`
      },
      {
        id: "five-reward-categories",
        title: "Five Reward Categories & Examples",
        duration: "3 min",
        content: `Choose activities from different categories to create a balanced reward system:

## Physical
**10‑Minute Option:** 15 push‑ups or 50 jumping jacks
**Deeper Dive (30+ min):** Group spin class, weekend hike

## Creative
**10‑Minute Option:** Doodle a cartoon
**Deeper Dive (30+ min):** Take a pottery or guitar lesson

## Social
**10‑Minute Option:** Voice memo a friend
**Deeper Dive (30+ min):** Plan a board‑game night

## Sensory
**10‑Minute Option:** Light a scented candle & breathe
**Deeper Dive (30+ min):** DIY spa evening with bath & playlist

## Achievement
**10‑Minute Option:** Cross one task off to‑do list
**Deeper Dive (30+ min):** Finish a personal project milestone

**Pick at least one option from two different categories per day.**`
      },
      {
        id: "micro-celebrations",
        title: "Micro‑Celebrations: The 60‑Second Method",
        duration: "2 min",
        content: `When you resist a craving or hit a milestone, celebrate immediately:

## 1. Name the Win
*"I declined a beer just now."*

## 2. Physical Anchor
Pump fist, stretch arms, or grin—body movements tag memory.

## 3. Tiny Treat
Sip flavored seltzer, play 30 sec of a favorite song.

## 4. Mental Replay
Close eyes, replay the moment of success once.

**This quadruple cue (verbal, physical, sensory, mental) cements the brain's new reward pathway.**`
      },
      {
        id: "personal-reward-grid",
        title: "Designing Your Personal Reward Grid",
        duration: "2 min",
        content: `Create a personalized reward plan for common triggers:

## Example Grid

**Trigger:** Craving after work
**Replacement Reward:** 10‑min brisk walk with music
**Prep Needed:** Sneakers by door
**Backup Option:** 5‑min stretch routine

**Trigger:** Finished big task
**Replacement Reward:** Brew specialty tea, 3 min mindful sip
**Prep Needed:** Stock tea
**Backup Option:** Play favorite meme video

**Trigger:** Weekend boredom
**Replacement Reward:** Try a new recipe
**Prep Needed:** Grocery list
**Backup Option:** Watch 20 min coding tutorial

**Print or save this grid; aim to fill three boxes daily.**`
      },
      {
        id: "gamify-progress",
        title: "Gamify Your Progress",
        duration: "1 min",
        content: `Make rewards more engaging with game mechanics:

## Point System
1 point per healthy reward; 100 pts = small purchase (book, plant).

## Streak Tracker
Mark "R" on calendar for each reward day; streaks tap intrinsic motivation.

## Level‑Up Challenges
After 7‑day streak, upgrade: walk → jog, doodle → full sketch, etc.

**Gamification satisfies the brain's need for novelty and achievement.**`
      },
      {
        id: "action-checklist-rewards",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Reward System Implementation

**Today:** List 10 quick rewards (2 in each category). *(5 min)*

**Tonight:** Try one micro‑celebration when you resist a drink cue. *(1 min)*

**This Week:** Build a reward grid & track points. *(10 min)*

**Weekly:** Redeem points for a healthy treat; refresh reward list for novelty. *(5 min)*

Consistency in rewarding positive behaviors creates lasting habit change.`
      },
      {
        id: "key-takeaways-rewards",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **A solid reward system adds joy** instead of merely subtracting alcohol.

• **Mix physical, creative, social, sensory, and achievement rewards** for balanced dopamine.

• **Micro‑celebrations wire the brain** to crave healthy wins.

• **Gamifying progress keeps motivation fresh** long after the quitting novelty fades.

**Estimated read time:** ~6 minutes. Whenever a craving whispers "I deserve something," open this module—then give yourself a reward that truly moves you forward.`
      }
    ]
  },
  {
    id: "navigating-social-situations",
    title: "Navigating Social Situations",
    description: "Scripts and tactics for saying no, dodging pressure, and enjoying events drink-free",
    icon: "account-multiple",
    color: "#06B6D4",
    category: "Social",
    estimatedTime: "6 min read",
    sections: [
      {
        id: "why-social-feels-risky",
        title: "Why Parties & Pubs Feel Risky",
        duration: "1 min",
        content: `Social drinking environments trigger multiple challenges:

• **Automatic cues:** Glass clinks, bar smell, friends shouting "cheers."

• **Fear of judgment:** Worry you'll look boring or get grilled.

• **Peer momentum:** "Just have one" echoes every five minutes.

**The good news:** A plan + a few rehearsed lines defuse 90% of this pressure.`
      },
      {
        id: "no-thanks-scripts",
        title: "One‑Line 'No Thanks' Scripts",
        duration: "2 min",
        content: `Choose your response based on the situation and relationship:

## Polite
**Script:** *"Thanks, I'm good with this for now."* (Raise your glass of soda)
**When to Use:** Casual offers from acquaintances

## Health
**Script:** *"Doctor's orders—taking a break for my sleep."*
**When to Use:** Concerned friends/family

## Humor
**Script:** *"I'm training for the world yawn‑championship tomorrow."*
**When to Use:** Lighten the mood with close pals

## Direct
**Script:** *"No, I'm not drinking tonight, but thanks."*
**When to Use:** Persistent pushers

## Deflect
**Script:** *"I'm DD."* (Designated Driver)
**When to Use:** Quick exit, minimal chat

**Pro tip:** Deliver, pause, then change subject ("So how's the new job?").`
      },
      {
        id: "byo-drink-strategy",
        title: "The BYO‑Drink Strategy",
        duration: "1 min",
        content: `Arrive with a non‑alcoholic option in hand:

## Sparkling water + lime in rocks glass
**Why It Works:** Looks like a cocktail—fewer questions

## Alcohol‑free beer
**Why It Works:** Fits in at BBQs, sports events

## Canned mocktail (0% G&T, mojito, etc.)
**Why It Works:** Same ritual, none of the buzz

**Key insight:** Holding a drink stops half the offers before they start.`
      },
      {
        id: "peer-pressure-tiers",
        title: "Handling Peer Pressure Tiers",
        duration: "2 min",
        content: `Match your response to the level of pressure:

## Tier 1: Curious
**Typical Line:** *"Not drinking?"*
**Your Response:** Polite script + subject change

## Tier 2: Challenger
**Typical Line:** *"Come on, just one."*
**Your Response:** Direct script; walk to restroom or bar

## Tier 3: Teaser
**Typical Line:** *"Lightweight!"*
**Your Response:** Humor script; let it roll off

## Tier 4: Pushy
**Typical Line:** Keeps refilling your glass
**Your Response:** Set boundary: cover glass, step back; exit conversation

**Remember:** Their discomfort ≠ your responsibility.`
      },
      {
        id: "pre-event-checklist",
        title: "Pre‑Event Game Plan (The 'SOCIAL' Checklist)",
        duration: "2 min",
        content: `Prepare for success with this systematic approach:

## S - Scan the invite
**Example:** Bar? House? Seated dinner?

## O - Order your ride / exit plan
**Example:** Set a leave‑by time on phone alarm

## C - Choose a BYO drink
**Example:** Pack two NA beers

## I - Inform 1 ally
**Example:** Text friend: "Staying alcohol‑free—got my back?"

## A - Anchor with food
**Example:** Eat protein snack before arrival

## L - Line up a reward
**Example:** Post‑event treat: late‑night taco, new playlist

This checklist transforms anxiety into actionable preparation.`
      },
      {
        id: "high-risk-moments",
        title: "High‑Risk Moments & Micro‑Moves",
        duration: "1 min",
        content: `Navigate tricky moments with these quick tactics:

## First arrival
**Mini Tactic:** Grab NA drink immediately

## Group toast
**Mini Tactic:** Clink with water—no one notices

## Lull in conversation
**Mini Tactic:** Step outside, check phone, reset breathing

## Friends order rounds
**Mini Tactic:** Order soda with bitters—looks fancy

Small moves prevent big moments of vulnerability.`
      },
      {
        id: "exit-strategies",
        title: "Exit Strategies (if it gets too much)",
        duration: "1 min",
        content: `When the pressure becomes overwhelming, use these escape routes:

• **Bathroom break → Uber app**

• *"Early meeting—need to bail."*

• *"My ride's here, great seeing you!"*

**Key principle:** Leaving early > staying and caving.

Your sobriety is more important than any social obligation.`
      },
      {
        id: "action-checklist-social",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Social Situation Preparation

**Today:** Pick 2 favorite "no thanks" scripts; say them aloud. *(2 min)*

**Before Next Event:** Pack BYO drink + set phone alarm exit time. *(5 min)*

**During Event:** Use first 5 minutes to get NA drink & scout a quiet corner. *(5 min)*

**After Event:** Reward yourself (Module 8) & note any trigger moments. *(5 min)*

Practice makes these responses automatic and confident.`
      },
      {
        id: "key-takeaways-social",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **Scripts + BYO drink** cut most awkward offers short.

• **SOCIAL checklist** preps you for venue, allies, and exit.

• **Peer pressure tiers need matching firmness**—polite → direct.

• **Exiting early is strength, not failure**—protecting sobriety comes first.

**Estimated read time:** ~6 minutes. Open this module before any gathering, rehearse a line or two, and walk in ready instead of worried.`
      }
    ]
  },
  {
    id: "sleep-after-alcohol",
    title: "Sleep After Alcohol",
    description: "Why your nights get deeper once you quit—and evidence-based hacks to reset your body clock",
    icon: "sleep",
    color: "#4F46E5",
    category: "Recovery",
    estimatedTime: "7 min read",
    sections: [
      {
        id: "post-quit-sleep-bounce",
        title: "The Post‑Quit Sleep Bounce",
        duration: "1 min",
        content: `Quitting alcohol removes a nightly sedative that fragments REM and deep sleep. Within days, the brain starts stitching longer sleep cycles, leading to:

• **Fewer 3 a.m. wake‑ups**
• **More vivid dreams (REM rebound)**
• **Higher morning energy and mood**

Your sleep quality will dramatically improve—be patient through the initial adjustment period.`
      },
      {
        id: "alcohol-sleep-disruption",
        title: "How Alcohol Disrupts Sleep Architecture",
        duration: "2 min",
        content: `## Understanding Sleep Stages and Alcohol's Impact

**Stage 1 (Light Sleep)**
*Normal:* Drift phase
*Alcohol's Effect:* Shorter onset (passes out faster)
*After Quitting:* Returns to natural 5–10 min

**Stage 2 (Light Sleep)**
*Normal:* Memory consolidation
*Alcohol's Effect:* Longer but unstable
*After Quitting:* Normalizes, more spindles

**Stage 3 (Deep Sleep)**
*Normal:* Body repair, growth hormone release
*Alcohol's Effect:* Suppressed after first half of night
*After Quitting:* Rebounds ↑ 10–20% in 7–14 days

**REM Sleep**
*Normal:* Emotion processing, learning
*Alcohol's Effect:* Sharply reduced; fragmented
*After Quitting:* REM rebound nights 3–7, then steady`
      },
      {
        id: "14-day-sleep-timeline",
        title: "The 14‑Day Sleep Timeline",
        duration: "2 min",
        content: `## What to Expect During Sleep Recovery

**Day 0–2**
*What You Might Feel:* Falling asleep OK, but jittery 2 a.m. wake‑ups
*Why:* Withdrawal: cortisol spike

**Day 3–7**
*What You Might Feel:* Vivid/strange dreams, sweat, light insomnia
*Why:* REM rebound + autonomic reset

**Day 7–14**
*What You Might Feel:* Longer deep‑sleep blocks, easier mornings
*Why:* Growth hormone surge; circadian rhythm aligning

**Day 14+**
*What You Might Feel:* Stable 90‑min cycles, dream recall normal
*Why:* Neurotransmitters balanced

**⚠️ Severe insomnia > 2 weeks? Consult a healthcare professional.**`
      },
      {
        id: "circadian-reset-toolkit",
        title: "Circadian‑Reset Toolkit",
        duration: "3 min",
        content: `## Evidence-Based Sleep Optimization Strategies

**Morning Light**
*Action:* 10–15 min outside within 30 min of waking
*Science‑Backed Impact:* Anchors body clock; boosts serotonin

**Consistent Wake Time**
*Action:* 7‑day same‑time alarm (even weekends)
*Science‑Backed Impact:* Trains suprachiasmatic nucleus—the "master clock"

**Caffeine Cut‑Off**
*Action:* No caffeine after 2 p.m.
*Science‑Backed Impact:* Reduces sleep‑latency by ~30 min

**Evening Wind‑Down**
*Action:* 60‑min screen‑free, dim lights
*Science‑Backed Impact:* Melatonin rises 2‑3×

**Temperature Drop**
*Action:* Cool bedroom 17–19 °C (63–66 °F)
*Science‑Backed Impact:* Core temp fall cues sleep onset

**Exercise Timing**
*Action:* 20‑30 min cardio before 6 p.m.
*Science‑Backed Impact:* Increases deep sleep, but avoid late intense workouts`
      },
      {
        id: "sleep-rescue-moves",
        title: "Quick Sleep‑Rescue Moves (When You Can't Doze Off)",
        duration: "1 min",
        content: `When sleep won't come, try these evidence-based techniques:

## 4‑7‑8 Breathing
In 4 s → hold 7 s → out 8 s × 5 cycles

## Paradoxical Intention
Tell yourself to stay awake—reduces performance anxiety

## Progressive Muscle Relaxation
Leg Tense‑Release: Flex calves 5 s, release 10 s → move upward, muscle group by group

These techniques activate your parasympathetic nervous system for natural relaxation.`
      },
      {
        id: "supplements-safety",
        title: "Supplements & Safety Notes",
        duration: "1 min",
        content: `## Sleep-Supporting Supplements

**Magnesium Glycinate**
*Typical Dose:* 200‑400 mg 1 hr pre‑bed
*Caveats:* May loosen stools at high dose

**Melatonin**
*Typical Dose:* 0.3‑1 mg 30 min pre‑bed
*Caveats:* Start low; higher ≠ better

**L‑Theanine**
*Typical Dose:* 100‑200 mg with evening tea
*Caveats:* Calming, not sedating

**Valerian Root**
*Typical Dose:* 400‑600 mg
*Caveats:* Possible grogginess; avoid if pregnant

**⚠️ Always check with a healthcare provider, especially if on medications.**`
      },
      {
        id: "action-checklist-sleep",
        title: "Action Checklist",
        duration: "1 min",
        content: `## Your Sleep Recovery Plan

**Tonight:** Set bedroom temp to 18 °C; create 60‑min screen‑free buffer. *(5 min)*

**Tomorrow AM:** Get 10 min sunlight walk within 30 min of waking. *(10 min)*

**Daily (14 days):** Fixed wake time; log sleep quality (1‑10). *(1 min)*

**Weekly:** Review sleep log; adjust caffeine and workout timing. *(5 min)*

Consistency in these habits will accelerate your sleep recovery.`
      },
      {
        id: "key-takeaways-sleep",
        title: "Key Takeaways",
        duration: "30 sec",
        content: `## Remember These Points

• **Alcohol knocks you out but shreds deep and REM sleep.**

• **Within 1–2 weeks of quitting, deep sleep rebounds and energy climbs.**

• **Morning light, fixed wake time, cool dark room, and evening wind‑down** reset your body clock fastest.

• **Track sleep for 14 days**; small tweaks (caffeine cut‑off, exercise timing) yield big gains.

**Estimated read time:** ~7 minutes. Revisit whenever your sleep feels shaky—consistent habits will keep the post‑quit rest upgrade rolling.`
      }
    ]
  }
];

export const getModuleById = (id: string): Module | undefined => {
  return MODULES_DATA.find(module => module.id === id);
};

export const getAllModules = (): Module[] => {
  return MODULES_DATA;
};