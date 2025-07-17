import { ResourcesData, ResourceModule } from '@/types/resources';

// Lazy-loaded content map to reduce initial bundle size
const contentLoader = {
  'what-is-alcohol': () => `# What is Alcohol?

Alcohol is a clear liquid made by fermenting fruits, grains, or other plants. When you take a sip, the alcohol—technically called ethanol—travels quickly from your stomach into your bloodstream. From there it reaches every part of your body, including your brain. That's why a single drink can change how you feel and think within minutes.

## Why Learning About Alcohol Matters

If you're trying to quit or cut back, knowing what alcohol does inside you makes the journey easier. Understanding its effects helps you recognize why cravings happen, why "just one drink" can feel so tempting, and why your mood and sleep improve when you stay alcohol-free. Knowledge turns vague worries into clear reasons to keep going.

### Key Points to Remember

- **Alcohol is a depressant.** It slows communication between brain cells. At first this feels relaxing, but over time it can lower your mood, reduce motivation, and increase anxiety when you're sober again.
- **Your liver does the heavy lifting.** This hardworking organ breaks alcohol down so your body can get rid of it. The process is slow—about one standard drink per hour. Drinking faster than that forces your liver to store unprocessed alcohol, which can damage liver cells over time.
- **Sleep quality suffers.** Alcohol may help you fall asleep but blocks the deep, restorative stages your brain needs. That's why you might wake up feeling foggy even after a full night in bed.
- **Tolerance builds, dependence follows.** Regular drinking trains your brain to expect alcohol to relax or reward it. As tolerance rises, you need more to feel the same effect, and stopping abruptly can cause withdrawal symptoms like shakiness or irritability.
- **Small changes bring big wins.** Even a short break—say, one alcohol-free week—lets your liver repair, improves hydration, and lifts mental clarity. Each day without alcohol is a physiological reset.

### Practical Tips You Can Use Today

- **Track your triggers.** Note times, places, or emotions that spark cravings. A simple journal entry can reveal patterns you can plan around.
- **Hydrate first.** Drinking water or a flavored seltzer when a craving hits gives your body something it actually needs and buys you time to let the urge fade.
- **Build replacement rituals.** Swap the evening drink for a walk, a warm shower, or a favorite podcast. Your brain still gets a reward, just without alcohol.
- **Ask for support early.** Share your goals with a friend, counselor, or online community. Feeling seen can halve the weight you carry.
- **Celebrate micro-wins.** Mark each alcohol-free day on a calendar. Watching the streak grow fuels motivation.

> You're choosing health, clarity, and self-respect—one decision at a time. Keep going; every alcohol-free day is proof that change is possible and that you are stronger than any craving.`,

  'why-addictive': () => `# Why Is Alcohol Addictive?

## Understanding Psychological and Physical Dependence

Alcohol doesn't just change how you feel for a few hours—it gradually teaches your brain and body to rely on it. This process is what we call addiction, and it has two intertwined parts: psychological dependence (the mental pull) and physical dependence (the bodily need).

### The Basics in Plain Language

**Psychological Dependence:** Every time you drink and feel relaxed, your brain releases "reward" chemicals like dopamine. Over repeated drinks, your brain starts linking alcohol with comfort, stress-relief, or fun. Soon, *stressful day = I need a drink* feels automatic.

**Physical Dependence:** With steady drinking, your nervous system adjusts to alcohol's constant presence by turning down its own calming chemicals. When alcohol isn't there, everything feels "too loud" inside—shakiness, sweating, irritability. Drinking again quiets the discomfort, reinforcing the cycle.

Together, these changes create cravings that can feel bigger than willpower alone.

## Why This Knowledge Helps You Quit

Recognizing that addiction grows from real brain-body adjustments—not personal weakness—reduces shame and boosts problem-solving. When you know cravings are chemical signals and emotional shortcuts, you can plan healthier ways to answer them instead of feeling blindsided.

### Key Points to Remember

- **Cravings peak, then fade.** Most urges last 10–20 minutes. They feel endless only while you're inside them.
- **Withdrawal isn't just "hangover."** Symptoms like tremors or anxiety mean your nervous system is recalibrating. Medical support can make this stage safer and more comfortable.
- **Stress amplifies psychological cues.** During high-pressure moments, the brain searches for familiar relief—it's learned that alcohol works fast. Rehearsing alternate coping tools beforehand shrinks this shortcut.
- **Recovery rewires the brain.** Each alcohol-free day lets reward circuits reset. Over weeks, natural pleasures (exercise, good food, laughter) start to feel vivid again.
- **Support short-circuits secrecy.** Talking openly counters the isolation that fuels addiction's hold.

### Practical Tips You Can Use Today

- **Name the craving aloud.** Saying "This is my brain asking for dopamine" helps you observe the urge instead of obeying it.
- **Move your body.** A brisk five-minute walk bumps up natural endorphins, dulling withdrawal jitters.
- **Create a 20-minute toolbox.** Line up quick distractions—call a friend, play a game, brew herbal tea—to ride out the urge window.
- **Practice micro-relaxers.** Deep breathing or a guided meditation app lowers stress hormones, cutting the psychological trigger at its root.

> You are not fighting yourself—you're guiding your brain back to balance. Every craving you surf, every day you stay alcohol-free, strengthens new pathways of calm and confidence. Keep going; freedom is already growing inside you.`,

  'myths-facts': () => `# Myths & Facts About Drinking

## Clearing Up Common Misconceptions

Alcohol is woven into many social traditions, so it's no surprise that half-truths and outright myths pop up everywhere. Sorting fact from fiction arms you with the knowledge—and confidence—you need to stay on track with your quit journey.

## Why Busting Myths Matters

Believing a myth ("red wine is good for my heart") can downplay real risks and make "just one glass" feel harmless. Knowing the facts helps you spot tempting excuses before they derail your progress and gives you solid answers when friends question your choice to stay alcohol-free.

### Four Big Myths—And the Real Facts

#### Myth 1: "I can 'sweat out' alcohol at the gym or in a sauna."
**Fact:** Only your liver clears alcohol—roughly one standard drink per hour. Exercise may help you feel alert, but it doesn't speed detox.
**Why It Matters:** Relying on workouts to sober up can lead to dangerous decisions like driving too soon.

#### Myth 2: "Beer and wine are safer than spirits."
**Fact:** The risk comes from total alcohol content, not the type of drink. A pint of strong beer can equal—or exceed—a shot of liquor.
**Why It Matters:** Counting drinks, not flavors, keeps you honest about intake.

#### Myth 3: "Drinking helps me sleep better."
**Fact:** Alcohol can knock you out quickly, but it blocks deep REM stages. You'll likely wake up restless or tired.
**Why It Matters:** Realizing booze disrupts rest makes bedtime cravings easier to resist.

#### Myth 4: "I'm fine—I only drink on weekends."
**Fact:** Bingeing a week's worth of alcohol in two nights strains the heart, liver, and brain more than small daily amounts.
**Why It Matters:** Even "weekend-only" habits can fuel dependence and health risks.

### Practical Tips to Put Truth Into Action

- **Do a reality check.** When a drinking excuse pops up, pause and ask, "Is that proven or just popular wisdom?" A quick search—or a look back at this list—can stop a myth from steering you off course.
- **Track standard drinks, not servings.** Use an app or note that counts actual grams of alcohol; it makes comparisons clear and myths obvious.
- **Plan myth-busters for social settings.** Keep a short, calm reply ready—"Actually, any alcohol can affect sleep"—so you feel prepared, not pressured, when someone repeats old lore.
- **Celebrate real benefits.** Note improvements you've felt: clearer skin, steadier mood, better mornings. These facts from your own life outweigh myths every time.

> You're choosing clarity over confusion and truth over hearsay—one smart decision at a time. Keep moving forward; every myth you debunk strengthens your resolve and lights the way to lasting change.`,

  'health-effects': () => `# How Alcohol Affects Your Health

## Short-Term and Long-Term Effects

Alcohol isn't just "empty calories" in a glass—it's a substance that changes how nearly every system in your body works. Those changes can feel subtle at first, but over time they add up. Knowing both the immediate and the lasting effects helps you see the true cost of "just one more" and celebrate each alcohol-free day as a real gain for your health.

## Why This Knowledge Matters When You're Quitting

Cravings often whisper, "It's only tonight; you'll feel fine tomorrow." Understanding what really happens inside you—both tonight and ten years from now—turns that whisper into a clear reminder of why you're making a different choice. Facts replace fear with purpose.

### Key Health Effects to Keep in Mind

| **Short-Term (minutes to hours)** | **Long-Term (months to years)** |
|-----------------------------------|----------------------------------|
| Slower reflexes, blurred vision, and poor coordination raise the risk of accidents and injuries. | Liver strain can progress from fatty liver to hepatitis to cirrhosis, permanently scarring the organ that filters your blood. |
| Dehydration and electrolyte loss cause headaches, dry mouth, and next-day fatigue. | High blood pressure and irregular heartbeat increase the chance of stroke or heart disease. |
| Disrupted REM sleep leaves you groggy and irritable even after a "full" night's rest. | Higher risk of at least seven cancers—including mouth, throat, breast, and colon—because alcohol damages cells and impairs DNA repair. |
| Blood-sugar swings trigger cravings for salty or sugary snacks, adding extra calories. | Ongoing changes in brain chemistry can lead to depression, anxiety, and memory problems. |

### Practical Tips You Can Use Today

- **Run a 7-day experiment.** Note your mood, energy, and sleep quality each morning. Most people see improvements within the first week of skipping alcohol—proof that short-term benefits arrive quickly.
- **Hydrate with intention.** Keep a refillable water or electrolyte bottle nearby. Proper hydration eases headaches and supports your liver as it clears leftover toxins.
- **Schedule a health check-in.** A quick visit with your doctor for liver enzymes, blood pressure, or cholesterol gives you a concrete baseline and shows progress over time.
- **Pair cravings with a positive habit.** When an urge hits, do 10 push-ups, stretch, or take five deep breaths. You'll boost circulation and reinforce a new, healthier reward loop.
- **Visualize your future self.** Picture waking up clear-headed for work, hiking without knee pain, or celebrating milestones with loved ones. Long-term effects feel real when you link them to personal goals.

> Choosing an alcohol-free path is choosing stronger organs, sharper thinking, and a more energetic life. Each day you say "no" is a step toward the healthiest version of you—and you deserve every step forward.`,

  'physical-benefits': () => `# The Physical Health Benefits of Quitting Alcohol

When you set down the glass for good, your body begins a quiet but powerful repair process. From your liver to your skin, every organ gets a chance to rest, recharge, and thrive. Here's what you can look forward to—often sooner than you think.

## Why These Benefits Matter

Cravings can make you focus on what you're "giving up." Shifting your attention to what you gain—better sleep, glowing skin, steady energy—turns abstinence into a daily reward rather than a restriction. Knowing the tangible perks keeps motivation strong when temptation strikes.

## Four Big Wins for Your Body

### 1. Liver Revival
Your liver handles toxins, but alcohol forces it to work overtime. Within weeks of quitting, fat around the liver starts to clear and enzyme levels normalize. Long-term, this means a lower risk of fatty-liver disease, hepatitis, and cirrhosis.

### 2. Deep, Restorative Sleep
Alcohol knocks you out quickly yet blocks REM and slow-wave stages. Once you stop drinking, your sleep cycles rebalance. Most people notice fewer 3 a.m. awakenings, more vivid dreams, and waking up refreshed instead of groggy.

### 3. Steady Energy and Mood
Without the blood-sugar swings and dehydration alcohol causes, your body maintains more stable glucose levels. The result: fewer afternoon slumps, better focus, and a calmer emotional baseline.

### 4. Healthier Skin
Alcohol dehydrates tissues and dilates blood vessels, leading to puffiness, redness, and breakouts. Hydration improves after just a few dry days, and fresh collagen production gradually returns your skin's natural glow.

## Practical Tips to Maximize These Gains

- **Hydrate Like It's Your Job.** Aim for at least eight glasses of water a day. Good hydration speeds liver recovery, smooths skin, and reduces fatigue.
- **Prioritize Sleep Hygiene.** Keep a consistent bedtime, dim screens an hour before bed, and create a cool, dark environment. Your newly balanced sleep cycles will thank you.
- **Choose Nutrient-Dense Foods.** Lean proteins, colorful veggies, and healthy fats supply the vitamins (like A, C, and E) your liver and skin use for repair.
- **Move Daily—Even Briefly.** A 20-minute walk boosts circulation, supports liver function, and lifts energy without the crash that alcohol once mimicked.
- **Track Visible Changes.** Snap a weekly photo of your face or note morning energy levels. Watching progress unfold reinforces your commitment.

> Each alcohol-free day is a gift to your future self: a stronger liver, brighter mornings, and skin that radiates health. Celebrate every step—you're rebuilding from the inside out, and the transformation has already begun.`,

  'mental-benefits': () => `# How Quitting Alcohol Lifts Your Mind

## Anxiety, Mood, and Mental Clarity

Alcohol doesn't just blur vision—it clouds emotions and thinking, too. While a drink can feel like quick stress relief, its after-effects often crank up anxiety, deepen low mood, and leave thoughts foggy. The good news: once you stop drinking, your brain starts to heal in remarkable ways.

## Why Mental Health Gains Matter

Cravings often masquerade as solutions—"I need a drink to calm down." Understanding that alcohol actually fuels the very stress and sadness you're trying to escape turns that illusion on its head. Each alcohol-free day isn't a sacrifice; it's an investment in genuine, lasting peace of mind.

### Three Core Improvements You Can Expect

#### 1. Calmer Nervous System (Less Anxiety)
Alcohol boosts a calming chemical called GABA while you drink, but your brain compensates by dialing its own GABA down and revving up stress hormones like cortisol. When the alcohol wears off, you're left jittery or panicky. Staying sober lets your brain chemicals rebalance, steadily lowering baseline anxiety over days and weeks.

#### 2. Brighter, Steadier Mood (Reduced Depression)
Regular drinking depletes serotonin and other "feel-good" neurotransmitters. Without alcohol's ups-and-downs, those levels rebuild. Many people notice fewer emotional crashes, more motivation, and a renewed ability to enjoy everyday pleasures.

#### 3. Sharpened Mental Clarity (Better Focus & Memory)
Alcohol disrupts REM sleep and slows brain cell communication, causing brain fog and forgetfulness. Consistent, quality sleep after quitting restores neural pathways. Within a month, tasks may feel easier, decisions quicker, and creativity fresher.

### Practical Ways to Boost These Benefits

- **Build a Calm-Down Toolkit.** Swap the 6 p.m. drink for deep-breathing apps, quick stretches, or a short mindfulness video. Training your body to relax naturally reinforces lower anxiety.
- **Move Your Body Daily.** Even a brisk ten-minute walk releases endorphins and serotonin, natural mood lifters that alcohol once tried (and failed) to imitate.
- **Guard Your Sleep Routine.** Aim for the same bedtime, dim lights, and screen-free wind-down. Quality sleep multiplies mental clarity and mood stability.
- **Nourish Your Brain.** Foods rich in omega-3s, B-vitamins, and protein (think salmon, leafy greens, eggs) give neurotransmitters the building blocks they need.
- **Connect, Don't Isolate.** Share victories and rough patches with friends, support groups, or a counselor. Being heard reduces rumination and strengthens resilience.

> Remember, each clear morning and calm evening is proof that your mind is reclaiming its natural balance. You're not just quitting a habit—you're nurturing a healthier, lighter, and more focused you. Keep going; every sober sunrise is a fresh start for your thoughts and feelings.`,

  'relationships-social': () => `# Rebuilding Connections: Alcohol, Relationships, and Your Social Life

For many people, drinking is woven into dinners, dates, and parties. Yet the same substance that seems to "bring people together" can quietly strain trust, blur communication, and leave you feeling isolated even in a crowded room. Understanding how alcohol interacts with your relationships—and how life blossoms when you remove it—can keep you motivated on your sober path.

## Why This Topic Matters

Healthy relationships thrive on presence, reliability, and authentic emotion. Alcohol lowers inhibitions in the moment, but it also distorts memory, mood, and judgment. Over time, missed plans, unpredictable behavior, or hurtful words said while drinking can chip away at trust. Quitting (or cutting back) restores consistency and clarity, giving friendships, family bonds, and romantic partnerships space to heal and deepen.

### Key Points to Remember

- **Alcohol can mask feelings—then magnify them.** What starts as "liquid courage" can turn into misread cues or arguments once the buzz fades. Sobriety lets you express emotions honestly and hear others clearly.
- **Dependence narrows your social circle.** If most plans revolve around drinking, opportunities with non-drinking friends—or family time—may shrink. Staying alcohol-free widens your options again.
- **Trust is a slow-build, quick-break asset.** Loved ones may forgive slip-ups, but repeated promises followed by drinking can erode confidence. Consistent sobriety rebuilds trust day by day.

### Practical Tips to Strengthen Your Social Life

- **Have an honest conversation.** Let close friends and partners know why you're quitting and how they can help—whether that's choosing an alcohol-free venue or simply checking in. Clear communication reduces awkwardness and sets expectations.
- **Plan sober-friendly activities.** Suggest coffee catch-ups, hiking, game nights, or movie marathons. Leading the plan shows you're still fun to be around and removes pressure from others to "pick a bar."
- **Practice a polite exit line.** If an event turns drinking-heavy, say: "I'm calling it a night—early morning tomorrow." You protect your progress without judging anyone else.
- **Find or build a support network.** Join a local hobby group, online community, or recovery meeting. New friendships formed around shared interests—not alcohol—can feel surprisingly refreshing.
- **Celebrate relational wins.** Notice calmer conversations, remembered birthdays, or more laughter at family dinners. A quick journal entry locks in these positive changes.

> You deserve relationships rooted in authenticity, laughter, and mutual respect. Each alcohol-free day is a gift not only to yourself but also to everyone who cares about you. Keep nurturing those connections—your social life will thank you.`,

  'financial-career': () => `# How Quitting Alcohol Boosts Your Wallet and Your Career

Giving up alcohol isn't just good for your body and mind—it's also a smart move for your bank account and professional life. Drinks add up in dollars, and the after-effects—foggy mornings, missed deadlines, shaky reliability—can quietly stall your career growth. When you remove alcohol from the equation, you gain money, focus, and a reputation for showing up at your best.

## Why This Matters on Your Quit Journey

Cravings often frame alcohol as a "small treat." Seeing the hidden price tags—weekly bar tabs, late-night food runs, ride-shares after parties, not to mention lost productivity—turns that "treat" into an obvious drain. Recognizing the financial and career upside keeps motivation high when temptation strikes.

### Key Benefits to Expect

#### Instant Savings
Even two $8 drinks a night can top $200 a month. Redirecting that cash toward goals—debt, travel, a hobby course—quickly feels more rewarding than a fleeting buzz.

#### Sharper Productivity
No hangovers means clearer mornings, faster problem-solving, and fewer mistakes—qualities bosses notice when promotion time rolls around.

#### Stronger Professional Image
Consistent punctuality, steady mood, and fresh energy build trust with colleagues and clients, opening doors to bigger projects and leadership roles.

#### Wider Networking Options
With no need to center events around bars, you're free to attend breakfasts, volunteer outings, or industry workshops where meaningful connections are forged.

### Practical Tips to Turn Gains Into Reality

- **Track a "Sober Savings Jar."** Use an app or envelope to stash the money you would have spent on drinks each week. Watching the total climb is a tangible, daily reward.
- **Invest in Self-Upgrades.** Allocate a portion of your savings to a course, certification, or professional wardrobe piece—visible proof that quitting fuels progress.
- **Schedule High-Value Tasks Early.** Tackle complex work in the morning while your clear head is at peak power; the wins reinforce how priceless sobriety is for performance.
- **Plan Alcohol-Free Networking.** Suggest coffee meet-ups, lunch walks, or virtual chats. Colleagues will remember the fresh idea, not the bar bill.
- **Review Wins Monthly.** Note extra income, praise from supervisors, or new opportunities landed. Concrete evidence strengthens commitment when cravings flare.

> Every alcohol-free day is a deposit in both your savings account and your professional future. Keep going—you're building wealth, credibility, and career momentum one clear, confident step at a time.`,

  'make-plan': () => `# How to Make a Plan to Quit

## Turning Intention into Action

Deciding to quit alcohol is a powerful first step. But willpower alone can wobble when stress hits or social pressure rises. A clear, personal plan transforms your goal from "I'll try" into "Here's exactly what I'll do." Think of it as building a map: the destination is sobriety, and each landmark keeps you on track.

## Why Having a Plan Matters

Alcohol changes brain chemistry—especially reward and stress circuits—so cravings often arrive suddenly and feel urgent. A written strategy removes guesswork in those tricky moments. Instead of debating with yourself, you follow the steps you already chose when your mind was clear and motivated.

### Five Building Blocks of an Effective Quit Plan

#### 1. Set a Start Date and Write It Down
Circle a day on the calendar within the next two weeks. Marking it makes the commitment real and gives you time to prepare—clearing out alcohol at home, telling supportive friends, arranging healthier routines.

#### 2. Define Your "Why"
List personal reasons: "I want steady energy for my kids," "I'm saving for a trip," "I want to wake up proud." Keep this note in your phone or wallet. Reading it when cravings strike reconnects you with purpose.

#### 3. Identify Triggers and Alternatives
Break down your typical drinking cues—time of day, places, emotions, people. For each trigger, list at least one alternate action: walk the dog at 6 p.m., order sparkling water at the pub, call a friend after stressful meetings. Planning swaps ahead prevents the "what now?" feeling.

#### 4. Build a Support Network Early
Tell a trusted friend, join an online group, or schedule a chat with a counselor. Support isn't just for crises; it's daily accountability and encouragement. Consider sharing your start date so others can cheer you on.

#### 5. Create a Reward System
Progress feels sweeter when celebrated. Choose small treats for milestones—new earbuds after the first sober week, a day trip after a month. Rewards teach your brain to associate sobriety with pleasure, crowding out the old alcohol-reward loop.

### Putting It All Together

Write your plan in one place—journal, notes app, or a printable template. Review it each morning and tweak as you learn what works. Remember: a plan is a living document, not a test you must ace on day one.

> You're designing your own success path—one thoughtful step at a time. Stick with the plan, adjust when needed, and trust that every prepared choice moves you closer to the life you envision. You've got this; your roadmap is in your hands.`,

  'cutting-tips': () => `# Practical Tips for Cutting Down—or Quitting for Good

Changing your drinking habits isn't a single leap; it's a series of doable steps that add up. Whether you're aiming to reduce your intake or stop entirely, the strategies below give you concrete actions to keep momentum steady and cravings manageable.

## Why Having Tactics Ready Helps

Alcohol can feel automatic—after work, with dinner, at celebrations. Clear tactics break that autopilot loop. They give you substitutions, guard-rails, and quick wins that prove progress is possible even when motivation dips.

### Five Actionable Strategies You Can Start Today

#### 1. Set a Clear Limit or Goal
Decide in advance: "No drinks Monday–Thursday," or "Maximum two on Friday night." Writing it down—on your phone, calendar, or app—turns a vague hope into a measurable target. Review your goal each morning to reinforce commitment.

#### 2. Use the "Delay and Distract" Rule
When an urge hits, promise yourself you'll wait 15 minutes and do something else: walk around the block, call a friend, play a song, or sip sparkling water. Most cravings peak quickly and fade; by the end of the delay, many disappear entirely.

#### 3. Track Every Drink (or Non-Drink)
Keep a simple log: date, time, situation, and how you felt. Seeing patterns—like stress-drinking after meetings—reveals triggers and highlights victories. Celebrate streaks of alcohol-free days; visual progress fuels motivation.

#### 4. Swap Rituals, Not Just Beverages
If you unwind with a glass of wine at 8 p.m., keep the unwinding time but change the activity. Try an herbal tea in your favorite glass, a short yoga video, or a puzzle. Maintaining the routine cues (location, time, relaxation) while removing alcohol makes new habits stick faster.

#### 5. Recruit Support Early—Not After Slips Happen
Share your plan with a trusted friend, partner, or online community. Ask them to check in mid-week or join you for alcohol-free outings. Accountability turns a private battle into a team effort and reduces the temptation to "quietly" abandon your goal.

## A Quick Note on Progress

Cutting down is progress; so is quitting. If you slip, treat it as data, not defeat. Review what triggered the drink, adjust your plan, and take the next small step forward. Each choice that steers you away from alcohol strengthens the next decision.

> You're building a healthier, freer version of yourself—one intentional choice at a time. Keep going; every alcohol-free moment is a win that's already yours.`,

  'handle-cravings': () => `# How to Handle Cravings

Cravings are temporary surges of desire—powerful, yes, but rarely lasting more than 15-20 minutes. They appear when your brain expects the familiar alcohol "reward" and fire off an urgent *Drink now!* message. Learning to ride out that wave instead of obeying it is one of the most useful skills on your quit journey.

## Why It Matters

Cravings often strike at predictable moments: after work, during social events, or when stress spikes. Knowing they're short-lived chemical signals—not proof that you're "weak"—helps you face them with strategy instead of self-blame.

### Five Go-To Techniques

| **Strategy** | **What to Do** | **Why It Works** |
|--------------|----------------|------------------|
| **Delay & Distract** | Promise yourself a 15-minute pause, then walk, stretch, or text a friend. | Most urges peak quickly; distraction lets the chemical surge fade. |
| **Urge Surfing** | Close your eyes, breathe slowly, and picture the craving as a wave that rises, crests, and falls. | Mindful observation separates "I'm having a craving" from "I must drink." |
| **Hydration First** | Drink a full glass of cold water or a flavored seltzer. | Replaces the hand-to-mouth ritual and corrects dehydration (a craving amplifier). |
| **Replace the Reward** | Keep a "craving box": sugar-free gum, a fragrant hand lotion, or a 5-minute comedy clip. | Gives your brain a new, healthier dopamine hit. |
| **Change Location** | Step outside, move to another room, or start driving (safely). | Physical context-switch breaks the mental loop tied to the environment. |

### Quick Affirmation

> "This craving is a passing signal; my choice is permanent." Repeat it, breathe, and watch the wave recede—you're steering, not the urge.`,

  'handle-relapse': () => `# What to Do If You Relapse

A relapse is a detour, not a dead end. One drinking episode—or even a stretch of them—doesn't erase your progress. What matters is how you respond next.

## First 24 Hours: Pause, Don't Panic

### Ensure Safety
If withdrawal symptoms (shaking, sweating, severe anxiety) appear, seek medical help.

### Drop the Shame Script
Replace "I blew it" with "I encountered data." Blame fuels the cycle; curiosity breaks it.

### Hydrate & Rest
Re-balance your body so you can think clearly about next steps.

## Reflect, Then Re-Plan

| **Question** | **Purpose** |
|--------------|-------------|
| What was happening right before I drank? | Spot hidden triggers—stress, celebration, loneliness. |
| What need was I trying to meet? | Identify emotions or situations alcohol was masking. |
| What could meet that need next time? | Develop new coping tools (call a friend, meditate, exercise). |

## Strengthen Your Safety Net

### Tell Someone You Trust
Speaking the truth out loud ends secrecy and invites support.

### Adjust Your Plan
Maybe shorten social exposure, add a counseling session, or stock more alcohol-free drinks.

### Reset a Micro-Goal
Aim for the next 24 hours sober. Small wins rebuild confidence fast.

## Reframe the Story

View relapse as feedback: your strategy met a challenge it couldn't yet handle. Tweaking the strategy—not questioning your worth—is the path forward.

> Remember: Every sunrise is a clean slate; resilience grows each time you stand back up.`,

  'goals-tracking': () => `# Setting Goals & Tracking Progress

Clear goals turn dream-level intentions ("drink less") into actionable steps ("30 alcohol-free days"). Tracking progress converts invisible brain-body changes into visible proof that fuels motivation.

## Craft SMART(ER) Goals

| **Element** | **Example** |
|-------------|-------------|
| **Specific** | "Zero drinks Sunday–Thursday." |
| **Measurable** | "Log drinks nightly in an app." |
| **Achievable** | Start with goals that stretch but don't snap. |
| **Relevant** | Tie to personal why: "More energy for morning workouts." |
| **Time-Bound** | "Evaluate after four weeks." |
| **Evaluated & Revised** | Adjust goals based on real-life feedback. |

## Tools for Tracking

### Digital Apps
Quit-drinking trackers that count sober days, money saved, and health gains.

### Bullet Journal
Color-code alcohol-free days, mood ratings, and exercise. Seeing patterns on one page is eye-opening.

### Habit Chains
Mark an "X" each sober day on a wall calendar. The growing chain becomes motivation not to break it.

### Savings Jar
Physically move cash you would have spent on drinks into a jar—visual, tangible progress.

## Celebrate Milestones

### Micro-Rewards
A new book after one sober week, fancy coffee after 10 days.

### Macro-Rewards
Weekend getaway at 90 days, or a course you've wanted to take.

Reinforcing wins teaches your brain that sobriety equals joy, not deprivation.

## Periodic Check-Ins

Every Sunday, ask: What worked? Where did I struggle? What's one tweak for the coming week? Continuous reflection keeps your plan alive and adaptive.

> **Motivational Note:** Progress isn't always linear, but the trend is upward when you keep showing up. Each mark on your tracker, each dollar saved, each clear morning is a badge of the stronger life you're building—one intentional choice at a time.`,

  'stress-management': () => `# Dealing with Stress Without Alcohol

Stress is a normal part of life—but alcohol only "hits the mute button" for a moment, then turns the volume up later. Learning alcohol-free stress-relief tools gives you comfort that actually lasts.

## Why It Matters

Cravings spike when tension rises. A ready toolkit keeps you from reaching for the default drink and reinforces your growing self-trust.

### Five Fast-Acting Strategies

| **Tool** | **How to Use It** | **Stress-Relief Science** |
|----------|-------------------|---------------------------|
| **Box Breathing 4-4-4-4** | Inhale 4 sec → hold 4 → exhale 4 → hold 4 (repeat 5x) | Lowers heart rate, steadies cortisol |
| **Two-Minute Body Scan** | Close eyes, move attention from toes to head, relaxing each area | Shifts focus away from racing thoughts |
| **10-Minute Walk** | Step outside, swing arms, notice sights and sounds | Movement + fresh air release endorphins |
| **Progressive Muscle Squeeze** | Tense then release each muscle group | Teaches body the feeling of "let go" |
| **"Brain Dump" Journal** | Write every worry for 5 min, no filter | Clears mental clutter, boosts perspective |

### Daily Affirmation

> "Stress is a signal, not a command. I can answer it in healthy ways."`,

  'healthy-habits': () => `# Healthy Habits & Hobbies to Replace Drinking

Removing alcohol leaves time and energy to fill with activities that energize rather than deplete.

## Why It Matters

New, rewarding routines crowd out cravings and rebuild your identity around interests—not beverages.

### Swap Ideas and Their Benefits

#### Creative Arts (painting, music, DIY crafts)
Flow state replaces the "buzz," increases dopamine naturally.

#### Movement-Based Fun (dance class, climbing gym, pickleball)
Boosts mood, builds social circles that aren't bar-centered.

#### Skill-Building (language app, coding, cooking lessons)
Gives tangible progress to celebrate instead of drink counts.

#### Nature Time (gardening, hiking, bird-watching)
Lowers blood pressure, fosters calm through green surroundings.

#### Service & Volunteering
Purpose-driven activities generate gratitude and connection.

### Tips to Get Started

- **Schedule, Don't "Fit In."** Block hobby time on your calendar like a meeting.
- **Start Tiny.** Ten minutes of guitar or a single tomato plant beats grand plans that never launch.
- **Pair With Craving Hours.** If urges strike at 7 p.m., that's yoga-mat time now.`,

  'mindfulness-meditation': () => `# Mindfulness & Meditation Practices

Mindfulness means paying attention—on purpose, in the present moment, without judgment. It trains your brain to notice cravings, emotions, and thoughts instead of reacting on autopilot.

## Why It Matters

Alcohol hijacks the "pause" between urge and action. Mindfulness rebuilds that pause, giving you choice.

### Simple Practices to Try

#### 5-Minute Breath Focus
Sit comfortably, feel each inhale/exhale. When the mind wanders, gently return to breath.

#### Sensory Grounding (5-4-3-2-1)
Name 5 things you see, 4 feel, 3 hear, 2 smell, 1 taste. Anchors you in now.

#### Loving-Kindness (Metta)
Repeat silently: "May I be safe. May I be healthy. May I be at peace." Then extend to others. Builds self-compassion that softens shame-based cravings.

#### Mindful Sipping—of Tea!
Notice aroma, warmth, flavor. Turning an everyday act into meditation rewires reward pathways.

### Making It Stick

- **Micro-Sessions Count.** Three 2-minute pauses during the day equal one long session.
- **Link to Habits.** Meditate right after brushing teeth or before lunch for consistency.
- **Use Guided Apps.** Headspace, Insight Timer, or free YouTube tracks can walk you through.`,

  'social-pressure': () => `# Managing Social Pressure to Drink

Parties, work events, or even family dinners can come with a chorus of "Just have one!" Preparing responses and boundaries keeps you confident and connected—without the glass.

## Why It Matters

Social pressure is one of the top relapse triggers. A plan turns awkward moments into easy redirections.

### Four-Step Strategy

#### 1. Script Your "No, Thanks."
- "I'm driving tonight."
- "I'm on a health kick—sparkling water for me."

Practice aloud so it feels natural.

#### 2. Carry a Decoy Drink
Club soda with lime or a zero-proof cocktail keeps hands full and questions minimal.

#### 3. Recruit an Ally
Tell one friend your goal; ask them to steer conversations or suggest moving to the dance floor when refills start.

#### 4. Plan an Exit Route
If pressure mounts, leave gracefully: "Great seeing you—early start tomorrow!" Protecting sobriety beats politeness.

### Extra Tips

- **Host Your Own Events.** Offer creative mocktails and activities that aren't drink-centric.
- **Reframe FOMO.** Focus on genuine connections and next-day energy instead of missing out on rounds.
- **Remember Your Why.** Glance at your saved "reasons list" on your phone before heading out.

> Each time you navigate social pressure successfully, you strengthen the neural pathway of self-respect and prove to yourself—and others—that fun and connection don't require alcohol.`,

  'withdrawal-expectations': () => `# What to Expect During Withdrawal

Withdrawal starts when your body notices that its usual supply of alcohol is gone. Because alcohol has been acting like a brake on your nervous system, suddenly removing it is like letting that brake snap back: everything revs higher for a while.

## Common Early Symptoms (6–24 hours after last drink)

| **Body** | **Mind** | **Sleep** |
|----------|----------|-----------|
| Shakiness, sweating, racing pulse | Anxiety, irritability, jumpiness | Trouble falling or staying asleep |

## Possible Later Symptoms (24–72 hours)

- **Nausea or vomiting** – dehydration worsens jitters.
- **Headache & sensitivity to light/sound** – nerves are on high alert.
- **Mild fever or clammy skin** – the body is resetting its thermostat.

Most people with mild-to-moderate dependence begin to feel steadier by day three or four, especially with rest, water, and nutritious food.

### Important: Severe cases can develop seizures, confusion, or hallucinations (called delirium tremens). These are medical emergencies—seek help immediately.

## Tips to Cope

- **Hydrate + electrolytes** to replace lost minerals.
- **Small, balanced meals** (bananas, toast, soup) keep blood sugar steady.
- **Cool, dark room** and gentle breathing exercises calm the nervous system.
- **Check in regularly** with a trusted friend, hotline, or healthcare provider.

> Remind yourself: "These symptoms prove my body is healing." Each hour you stay alcohol-free moves you closer to relief.`,

  'medical-help': () => `# When to Seek Medical Help

Alcohol withdrawal can range from uncomfortable to life-threatening; quick action keeps you safe.

## Call a Doctor or Go to the ER If You Experience

- **Severe shaking** that won't stop
- **Heart rate >120 bpm** or blood pressure dangerously high
- **Seizure, fainting, or confusion** about where you are
- **Seeing or hearing things** that aren't there (visual or auditory hallucinations)
- **Persistent vomiting**—can't keep fluids down for 12 hours

## Why Professional Care Helps

### Medication Support
(e.g., benzodiazepines) eases the nervous-system rebound.

### IV Fluids & Vitamins
(especially thiamine) prevent complications like Wernicke–Korsakoff syndrome.

### Monitoring
Catches sudden changes before they spiral.

> If you're unsure, err on the side of safety. Withdrawal is temporary; complications can be permanent. Asking for help is a sign of strength, not failure.`,

  'recovery-timeline': () => `# How Long Does Recovery Take?

Recovery unfolds in phases—think of it as a marathon, not a sprint.

| **Phase** | **Time Frame** | **What Improves** | **What to Watch** |
|-----------|----------------|-------------------|-------------------|
| **Acute Detox** | 3–7 days | Shakes, sweats, sleep begin to normalize. | Dehydration, severe symptoms. |
| **Early Abstinence** | Weeks 1–4 | Energy rises, mood stabilizes, skin clears. | Post-acute withdrawal: fog, mild cravings. |
| **Consolidation** | Months 2–6 | Brain chemistry balances; pleasure in hobbies returns. | Triggers in social settings. |
| **Maintenance** | 6 months + | New habits feel natural; health markers improve. | Complacency—"one won't hurt." |

Timeline varies by age, health, and drinking history. Celebrate milestones—30 days, 90 days, one year—because each one marks real physiological change.`,

  'staying-sober': () => `# Staying Sober Long-Term

The first weeks focus on not drinking; long-term sobriety is about building a life so fulfilling that alcohol feels irrelevant. Here's how to make sobriety stick for months and years.

## The Four Pillars of Long-Term Success

### 1. Purpose Beyond "Not Drinking"
Replace "I don't drink" with "I am..." Fill in your new identity: artist, runner, mentor, entrepreneur. When sobriety serves a larger vision, motivation stays strong.

### 2. Community That Gets It
Surround yourself with people who celebrate your choice—whether that's AA, SMART Recovery, sober-curious friends, or online communities. Isolation kills progress; connection sustains it.

### 3. Ongoing Skill Development
Keep adding tools to your coping toolkit. Take a stress-management class, learn a new hobby, or see a therapist. Fresh skills prevent old patterns from sneaking back.

### 4. Regular Check-Ins with Yourself
Monthly or quarterly, ask: What's working? What feels shaky? How can I strengthen my foundation? Honest self-assessment catches slips before they become slides.

## The Power of Daily Practices

### Morning Intentions
Start each day by reviewing your "why" and setting a small alcohol-free goal.

### Evening Gratitude
End with three things you appreciated about your sober day.

### Weekly Planning
Schedule fun, alcohol-free activities so sobriety never feels like deprivation.

## Common Long-Term Challenges (And Solutions)

### "Life is Boring Without Alcohol"
**Solution:** Explore activities you avoided while drinking. Adventure is waiting.

### "I Feel Like I'm Missing Out"
**Solution:** Remember what you're gaining: energy, authenticity, deeper relationships, financial freedom.

### "One Drink Won't Hurt"
**Solution:** Play the tape forward. Where does "one drink" actually lead? Back to day one, usually.

## Your Long-Term Sobriety Mantra

> "I didn't quit drinking to have a smaller life—I quit to have a bigger one."

Every day sober is a day closer to the person you were meant to be. Keep going; your future self is counting on you.`,

  'build-network': () => `# How to Build a Support Network

A solid support network is your safety net—a group of people, tools, and resources that catch you when motivation dips and celebrate every victory. You don't need dozens of helpers; you need a few dependable ones who understand (or are willing to learn) what quitting alcohol requires.

## Why It Matters

Recovery research is clear: people who stay connected are far more likely to stay sober. Support offers accountability, reduces isolation, and reminds you that setbacks are bumps, not dead ends.

### Four Building Blocks

| **Step** | **What to Do** | **Quick Tip** |
|----------|----------------|---------------|
| **Identify Your "Core 3"** | Choose up to three trusted people (friend, partner, mentor) who genuinely want your success. | Pick listeners, not fixers—they'll hear you without judgment. |
| **Diversify Your Help** | Combine human support (friends), professional help (therapist), and peer groups (AA, SMART). | Variety means if one link weakens, the chain still holds. |
| **Set Clear Boundaries** | Tell supporters what helps (daily check-ins) and what doesn't (pressure to "just have one"). | Clear asks prevent confusion or resentment. |
| **Use Tech Wisely** | Recovery apps, online meetings, and sobriety forums fill gaps when in-person help isn't available. | Schedule app reminders so you can't "forget" meetings. |

> **Affirmation:** "I deserve help, and asking for it is an act of strength."`,

  'family-friends': () => `# Talking to Family & Friends

Explaining your decision can feel daunting, but transparency turns awkwardness into understanding.

## Why It Matters

Loved ones often influence social plans and home environments. Clear communication heads off unintentional triggers and invites genuine support.

### A Simple Conversation Framework

#### Lead with Your "Why."
"I'm quitting alcohol to improve my health and mood."

#### State What You Need.
"It helps when we keep the house alcohol-free."

#### Offer Reassurance.
"I still want to hang out—I'll bring mocktails!"

#### Invite Questions.
"Anything you're curious or worried about?"

## Tips for Tough Reactions

### Defensiveness
Acknowledge feelings—"I get that this changes our usual routine."

### Jokes or Pressure
Calmly repeat your boundary, then change the topic.

### Dismissal
Suggest a later chat; some people need time to process.

> Remember: You control your choices; their acceptance may take time but that's on their timeline, not yours.`,

  'therapy-help': () => `# How Therapy Can Help

Therapy isn't "just talking"; it's guided problem-solving with a trained professional who knows the terrain of addiction and mental health.

## Why It Matters

Alcohol often coexists with anxiety, trauma, or depression. A therapist helps untangle these threads so sobriety rests on solid emotional ground.

### Common Therapy Approaches

| **Method** | **Focus** | **Benefit** |
|------------|-----------|-------------|
| **CBT (Cognitive-Behavioral Therapy)** | Thoughts → Feelings → Actions | Teaches skills to reframe triggers and cravings. |
| **Motivational Interviewing** | Strengthen personal reasons for change | Turns ambivalence into concrete goals. |
| **Trauma-Informed Therapy** | Address past events fueling drinking | Reduces flashbacks, nightmares, and stress drinking. |

## Getting Started

### Search by Specialty
Look for "addiction counselor" or "substance use therapist."

### Check Fit After 1–2 Sessions
You should feel heard and respected, not judged.

### Use Insurance or Sliding Scale Clinics
Cost shouldn't block care; many providers adjust fees.

> Therapy offers a confidential space to practice coping skills before real-world tests appear.`,

  'support-groups': () => `# Understanding Support Groups (AA, SMART Recovery, Etc.)

Support groups gather people walking the same path, offering empathy and practical tools you won't find elsewhere.

## Why They Work

- **Shared Experience** removes shame—"They get it."
- **Structured Steps or Tools** (12 Steps, SMART's ABC model) give clear action plans.
- **Regular Meetings** create routine accountability.

### Two Major Options

| **Group** | **Core Approach** | **Meeting Style** | **Best For** |
|-----------|-------------------|-------------------|-------------|
| **AA (Alcoholics Anonymous)** | 12-Step, spiritual emphasis | In-person & online, sponsor system | Those who like community + spiritual framing. |
| **SMART Recovery** | Science-based CBT tools | Facilitator-led discussions, worksheets | Those preferring secular, evidence-based methods. |

*(Many local hospitals, churches, and community centers also host secular "Sober Circles" or women-only/men-only groups—shop around.)*

## How to Try One

- **Attend three meetings** before deciding—each group vibe is different.
- **Listen first, share when ready.** No one will force you to speak.
- **Collect resources:** Pamphlets, phone lists, or app links offer 24/7 help outside meetings.

> **Key Takeaway:** You don't have to do this alone, and you shouldn't. The right mix of personal supporters, professional guidance, and peer groups forms a sturdy bridge from early sobriety to lifelong freedom.`,

  'real-stories': () => `# Real Stories from People Who Quit

Everyday victories can be just as inspiring as celebrity headlines. Here are three short, composite stories gathered from peer-support forums and recovery interviews. Names and details are changed, but the challenges—and the triumphs—are very real.

## Maria, 38, teacher – "I wanted my mornings back."

After years of "wine-o'clock" to unwind from grading papers, Maria woke up one Saturday unable to remember how she got to bed. She set a 30-day alcohol-free challenge, replaced her 7 p.m. glass with peppermint tea, and called a friend whenever cravings peaked. Thirty days stretched into six months; she now runs a weekend art club for her students with the energy she once lost to hangovers.

## Jamal, 45, engineer – "Stress wasn't my enemy; avoidance was."

Late-night coding sessions paired with craft beer became Jamal's norm—until a panic attack on the subway scared him sober-curious. He worked with a therapist on breathing techniques, joined a local gym for end-of-day workouts, and logged each sober night in a habit-tracking app. One year later, Jamal's promotion came with feedback that his focus and reliability had skyrocketed.

## Alisha, 27, entrepreneur – "I found community where I least expected."

Alisha feared losing her social life if she quit. She started attending alcohol-free networking events and hosted mocktail brunches. New friendships formed around hiking and startup workshops, not bar crawls. Six months in, she says the best reward is "remembering conversations and never needing apologies the next morning."

## Why These Stories Matter

They prove that sobriety isn't limited to any age, job, or personality. The common threads are clear goals, substitute rituals, honest support, and a willingness to course-correct. If they can do it—so can you.`,

  'famous-people': () => `# Famous People Who Quit Drinking

Celebrity journeys often show that no amount of success protects you from alcohol's grip—but recovery protects your success. A few standout examples:

## Celebrity Success Stories

### Ringo Starr
The Beatles legend marked 37 years sober and credits rehab and daily gratitude for "living in the moment."

### Rihanna
The global superstar shared that she "didn't drink all year" in 2024, celebrating the New Year with a sober milestone instead of champagne.

### Tom Holland
The Spider-Man actor publicly called ditching alcohol "the best decision" for his mental health, inspiring fans who follow his ongoing sober journey.

### Miley Cyrus
Five years into sobriety, Miley says clear thinking and vocal stamina are her biggest gains.

### Lance Armstrong
The former cyclist revealed that a year without alcohol improved his focus and motivation.

## What We Can Learn

- **Relapse isn't the end.** Several of these stars had setbacks before long-term success.
- **Career benefits are real.** Many credit sobriety for creative breakthroughs, business ventures, or athletic comebacks.
- **Sharing helps others.** Their openness reduces stigma and reminds millions that recovery is possible at any stage of life or fame.

> Let their public victories fuel your private ones.`,

  'motivational-quotes': () => `# Motivational Quotes & Affirmations

Need a quick boost? Pin, save, or screenshot these words:

## Inspiring Quotes

> "To have our eyes open soberly with all our senses and memory intact allows some of the most rewarding, soul-nourishing pleasures possible."  
> — Alexandra Katehakis

> "It's not recovery that is painful; our resistance to it is what hurts."  
> — Narcotics Anonymous

> "You need only allow gentle hope to enter your heart. Exhale and give yourself some time."  
> — Russell Brand

> "Sobriety isn't for cowards… stopping drinking's the easy part. Then we have to face ourselves."  
> — Louise Penny

> "Your addiction is not your identity."  
> — Toni Sorenson

## Daily Affirmations

- I trade short-term numbness for long-term peace.
- Each clear sunrise is proof of my progress.
- Cravings are clouds; my commitment is the sky.
- I deserve relationships built on presence, not pints.
- Today, I choose clarity, courage, and compassion.

> Repeat any line that resonates, breathe deeply, and step into your next alcohol-free hour. Your story of inspiration is already unfolding.`,

  'alcohol-mental-health': () => `# Alcohol & Mental Health

## Depression, Anxiety, PTSD

### What Happens

Alcohol is a short-lived mood-shifter. It briefly boosts calming brain chemicals (GABA, dopamine), then rebounds with surges of stress hormones. Over time this roller-coaster:

- **Depression:** Lowers serotonin, deepening sad or empty moods.
- **Anxiety:** Trains the body to depend on alcohol for calm; between drinks the nervous system "over-fires," causing jitters or panic.
- **PTSD:** Numbs intrusive memories in the moment but disrupts REM sleep—the stage where the brain sorts trauma—so flashbacks often worsen next day.

### Why It Matters when Quitting

Realizing that alcohol creates or magnifies many symptoms removes the myth that it's medicine. As sobriety lengthens, brain chemistry evens out, making talk-therapy and coping skills far more effective.

### Practical Steps

- **Name the feeling, not the drink.** Say, "I'm anxious" instead of "I need a beer." Labeling invites healthier solutions (walk, breathing app, call a friend).
- **Schedule professional help early.** Therapists versed in CBT or trauma-informed care can address root issues while cravings fade.
- **Nourish neurotransmitters.** Foods rich in omega-3s, B-vitamins, and tryptophan (salmon, leafy greens, eggs) rebuild mood chemistry.
- **Track mood daily.** A quick 1–10 rating shows you, in black and white, how feelings stabilize with each week alcohol-free.

> **Affirmation:** "My feelings deserve care, not camouflage."`,

  'alcohol-sleep': () => `# Alcohol & Sleep

## What Happens

A nightcap knocks you out fast but blocks deep slow-wave and REM stages. Result: lighter sleep, 3 a.m. wake-ups, and next-day fog.

## Why It Matters when Quitting

Quality sleep is the body's master repair mode—crucial for mood, immunity, and craving control. Restful nights make daytime sobriety much easier.

### Practical Steps

- **Create a wind-down ritual.** Swap the pour-over for chamomile tea, dim lights, read a paper book.
- **Keep a consistent clock.** Same bedtime/wake-time trains circadian rhythm now that alcohol isn't masking fatigue.
- **Block blue light.** Phone's night-shift or blue-blocking glasses protect melatonin, the natural sleep hormone alcohol once overrode.
- **Note improvements.** After one week sober many people fall asleep faster and wake feeling truly rested—let that motivate you.

> **Affirmation:** "Every alcohol-free night is a deeper reset for my body and mind."`,

  'alcohol-fitness': () => `# Alcohol & Fitness

## What Happens

Alcohol sabotages your workout gains and athletic performance in multiple ways. Even moderate drinking can significantly impact your fitness journey.

### How Alcohol Hurts Your Performance

#### Muscle Recovery & Growth
- **Protein synthesis disruption:** Alcohol interferes with your body's ability to build and repair muscle tissue.
- **Sleep quality decline:** Poor sleep means inadequate growth hormone release, slowing recovery.
- **Inflammation increase:** Alcohol triggers inflammatory responses that delay muscle healing.

#### Cardiovascular Impact
- **Dehydration:** Alcohol is a diuretic, reducing blood volume and making your heart work harder.
- **Irregular heart rhythm:** Even small amounts can affect heart rate variability during exercise.
- **Reduced endurance:** Impaired oxygen delivery to muscles limits stamina and performance.

#### Energy & Coordination
- **Blood sugar instability:** Alcohol disrupts glucose metabolism, causing energy crashes.
- **Motor skill impairment:** Balance, coordination, and reaction time suffer for hours after drinking.
- **Motivation decline:** The depressant effects make it harder to stick to workout routines.

## Why It Matters when Quitting

Removing alcohol unleashes your body's natural athletic potential. Many people discover they're stronger, faster, and more coordinated than they realized.

### The Fitness Benefits of Sobriety

#### Week 1-2: Foundation Building
- Better hydration leads to improved workout performance
- More consistent sleep means better recovery
- Increased motivation to exercise regularly

#### Month 1-3: Strength & Endurance Gains
- Noticeable improvements in lifting capacity
- Longer cardio sessions with less fatigue
- Faster recovery between workouts

#### Month 3+: Peak Performance
- Significant muscle growth and definition
- Personal records in strength and endurance
- Enhanced athletic coordination and agility

### Practical Steps to Maximize Fitness Gains

- **Track your progress.** Log workouts, weights, and times to see concrete improvements.
- **Prioritize hydration.** Aim for half your body weight in ounces of water daily.
- **Fuel properly.** Eat protein within 30 minutes post-workout for optimal recovery.
- **Get quality sleep.** 7-9 hours nightly for maximum growth hormone release.
- **Try new activities.** Sobriety often brings courage to attempt sports you avoided while drinking.

> **Remember:** Every alcohol-free day is a step toward your strongest, most capable self. Your body is designed to move, recover, and excel—give it the alcohol-free environment it needs to thrive.`,

  'alcohol-nutrition': () => `# Alcohol & Nutrition

## What Happens

Alcohol delivers 7 calories per gram—second only to fat—with zero vitamins. It also:

- **Blocks absorption** of B-vitamins, zinc, and magnesium.
- **Triggers blood-sugar swings** that spark junk-food cravings.
- **Irritates the gut lining,** making nutrient uptake harder.

## Why It Matters when Quitting

Restoring balanced nutrition accelerates organ repair, stabilises mood, and curbs cravings.

### How Alcohol Disrupts Your Nutrition

#### Empty Calories & Weight Gain
- A glass of wine = 120-150 calories
- A beer = 150-200 calories  
- A cocktail = 200-500+ calories
- These calories provide no nutrients, just blood sugar spikes and crashes

#### Nutrient Depletion
- **B-vitamins:** Essential for energy and nerve function
- **Magnesium:** Important for muscle and heart function
- **Zinc:** Critical for immune system and wound healing
- **Vitamin C:** Needed for collagen production and immunity

#### Digestive System Damage
- Inflamed stomach lining reduces nutrient absorption
- Disrupted gut bacteria affect mood and immunity
- Liver dysfunction impairs vitamin storage and processing

## The Nutritional Benefits of Quitting

### Immediate Improvements (Days 1-7)
- Better hydration and electrolyte balance
- Reduced inflammation in digestive tract
- More stable blood sugar levels

### Short-term Gains (Weeks 1-4)
- Improved nutrient absorption
- Natural appetite regulation returns
- Reduced cravings for processed foods

### Long-term Restoration (Months 1+)
- Fully replenished vitamin and mineral stores
- Healthy gut bacteria rebalance
- Optimal liver function for nutrient processing

### Practical Steps

- **Re-stock with whole foods.** Fill the fridge with colorful produce, legumes, nuts, and lean proteins to crowd out processed snacks.
- **Prioritize breakfast.** A protein-rich morning meal steadies glucose all day, cutting 5 p.m. craving spikes.
- **Supplement wisely.** Talk with a healthcare provider about B-complex, magnesium, and omega-3s to replace what alcohol drained.
- **Celebrate "bright plate" victories.** Snap photos of vibrant meals; visual wins keep motivation high.

> **Affirmation:** "Each nutrient-dense bite is a quiet apology my body instantly forgives."

### Bottom Line

Alcohol sneaks into every corner of health—mind, sleep, workouts, and diet. Remove it, and each area rebounds, multiplying your momentum toward a stronger, clearer life. You're not just cutting something out; you're making room for everything better to grow in.`
};

// Performance-optimized resource module structure without content
const createModule = (
  id: string,
  title: string,
  subtitle: string | undefined,
  icon: string,
  categoryId: string
): ResourceModule => ({
  id,
  title,
  subtitle,
  icon,
  categoryId,
  // Content is loaded lazily via getModuleContent function
  content: '', // Empty by default for performance
});

// Lazy content loading function
export const getModuleContent = (moduleId: string): string => {
  const loader = contentLoader[moduleId as keyof typeof contentLoader];
  if (!loader) {
    console.warn(`No content loader found for module: ${moduleId}`);
    return 'Content not available.';
  }
  
  try {
    return loader();
  } catch (error) {
    console.error(`Error loading content for module ${moduleId}:`, error);
    return 'Error loading content. Please try again.';
  }
};

// Optimized resource data structure
export const resourcesData: ResourcesData = {
  categories: [
    {
      id: 'understanding-alcohol',
      title: 'Understanding Alcohol',
      icon: 'flask',
      modules: [
        createModule(
          'what-is-alcohol',
          'What is Alcohol?',
          'Basic science, how it affects the body & brain',
          'science',
          'understanding-alcohol'
        ),
        createModule(
          'why-addictive',
          'Why is Alcohol Addictive?',
          'Psychological & physical dependence',
          'link',
          'understanding-alcohol'
        ),
        createModule(
          'myths-facts',
          'Myths & Facts about Drinking',
          undefined,
          'bulb',
          'understanding-alcohol'
        ),
        createModule(
          'health-effects',
          'How Alcohol Affects Your Health',
          'Short-term & long-term effects',
          'medical',
          'understanding-alcohol'
        )
      ]
    },
    {
      id: 'benefits-quitting',
      title: 'The Benefits of Quitting',
      icon: 'trophy',
      modules: [
        createModule(
          'physical-benefits',
          'Physical Health Benefits',
          'Liver, sleep, energy, skin improvements',
          'fitness',
          'benefits-quitting'
        ),
        createModule(
          'mental-benefits',
          'Mental Health Improvements',
          'Anxiety, depression, clarity',
          'happy',
          'benefits-quitting'
        ),
        createModule(
          'relationships-social',
          'Relationships & Social Life',
          undefined,
          'people',
          'benefits-quitting'
        ),
        createModule(
          'financial-career',
          'Financial & Career Benefits',
          undefined,
          'cash',
          'benefits-quitting'
        )
      ]
    },
    {
      id: 'strategies-quitting',
      title: 'Strategies for Quitting',
      icon: 'map',
      modules: [
        createModule(
          'make-plan',
          'How to Make a Plan to Quit',
          undefined,
          'document-text',
          'strategies-quitting'
        ),
        createModule(
          'cutting-tips',
          'Tips for Cutting Down or Quitting for Good',
          undefined,
          'cut',
          'strategies-quitting'
        ),
        createModule(
          'handle-cravings',
          'How to Handle Cravings',
          undefined,
          'shield',
          'strategies-quitting'
        ),
        createModule(
          'handle-relapse',
          'What to Do If You Relapse',
          undefined,
          'refresh',
          'strategies-quitting'
        ),
        createModule(
          'goals-tracking',
          'Setting Goals & Tracking Progress',
          undefined,
          'trending-up',
          'strategies-quitting'
        )
      ]
    },
    {
      id: 'coping-mechanisms',
      title: 'Coping Mechanisms',
      icon: 'heart',
      modules: [
        createModule(
          'stress-management',
          'Dealing with Stress Without Alcohol',
          undefined,
          'leaf',
          'coping-mechanisms'
        ),
        createModule(
          'healthy-habits',
          'Healthy Habits & Hobbies to Replace Drinking',
          undefined,
          'bicycle',
          'coping-mechanisms'
        ),
        createModule(
          'mindfulness-meditation',
          'Mindfulness & Meditation Practices',
          undefined,
          'flower',
          'coping-mechanisms'
        ),
        createModule(
          'social-pressure',
          'Managing Social Pressure to Drink',
          undefined,
          'people-circle',
          'coping-mechanisms'
        )
      ]
    },
    {
      id: 'withdrawal-recovery',
      title: 'Withdrawal & Recovery',
      icon: 'medical-outline',
      modules: [
        createModule(
          'withdrawal-expectations',
          'What to Expect During Withdrawal',
          undefined,
          'thermometer',
          'withdrawal-recovery'
        ),
        createModule(
          'medical-help',
          'When to Seek Medical Help',
          undefined,
          'medical',
          'withdrawal-recovery'
        ),
        createModule(
          'recovery-timeline',
          'How Long Does Recovery Take?',
          undefined,
          'time',
          'withdrawal-recovery'
        ),
        createModule(
          'staying-sober',
          'Staying Sober Long-Term',
          undefined,
          'checkmark-circle',
          'withdrawal-recovery'
        )
      ]
    },
    {
      id: 'support-systems',
      title: 'Support Systems',
      icon: 'people',
      modules: [
        createModule(
          'build-network',
          'How to Build a Support Network',
          undefined,
          'link',
          'support-systems'
        ),
        createModule(
          'family-friends',
          'Talking to Family & Friends',
          undefined,
          'chatbubbles',
          'support-systems'
        ),
        createModule(
          'therapy-help',
          'How Therapy Can Help',
          undefined,
          'person',
          'support-systems'
        ),
        createModule(
          'support-groups',
          'Understanding Support Groups',
          'AA, SMART Recovery, and more',
          'people-circle',
          'support-systems'
        )
      ]
    },
    {
      id: 'stories-inspiration',
      title: 'Stories & Inspiration',
      icon: 'star',
      modules: [
        createModule(
          'real-stories',
          'Real Stories from People Who Quit',
          undefined,
          'book',
          'stories-inspiration'
        ),
        createModule(
          'famous-people',
          'Famous People Who Quit Drinking',
          undefined,
          'ribbon',
          'stories-inspiration'
        ),
        createModule(
          'motivational-quotes',
          'Motivational Quotes & Affirmations',
          undefined,
          'quote',
          'stories-inspiration'
        )
      ]
    },
    {
      id: 'special-topics',
      title: 'Special Topics',
      icon: 'library',
      modules: [
        createModule(
          'alcohol-mental-health',
          'Alcohol & Mental Health',
          'Depression, anxiety, PTSD',
          'brain',
          'special-topics'
        ),
        createModule(
          'alcohol-sleep',
          'Alcohol & Sleep',
          undefined,
          'moon',
          'special-topics'
        ),
        createModule(
          'alcohol-fitness',
          'Alcohol & Fitness',
          undefined,
          'barbell',
          'special-topics'
        ),
        createModule(
          'alcohol-nutrition',
          'Alcohol & Nutrition',
          undefined,
          'nutrition',
          'special-topics'
        )
      ]
    }
  ]
};

// Cache for loaded content to avoid re-computation
const contentCache = new Map<string, string>();

// Enhanced version with caching
export const getCachedModuleContent = (moduleId: string): string => {
  // Check cache first
  if (contentCache.has(moduleId)) {
    return contentCache.get(moduleId)!;
  }
  
  // Load content and cache it
  const content = getModuleContent(moduleId);
  contentCache.set(moduleId, content);
  
  return content;
};

// Clear cache function for memory management
export const clearContentCache = (): void => {
  contentCache.clear();
};

// Get all module IDs for preloading if needed
export const getAllModuleIds = (): string[] => {
  return resourcesData.categories.flatMap(category => 
    category.modules.map(module => module.id)
  );
}; 