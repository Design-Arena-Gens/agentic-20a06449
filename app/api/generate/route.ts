import { NextResponse } from "next/server";

type VideoNiche = "facts" | "motivation" | "stories" | "productivity" | "mystery" | "science";

interface GeneratedVideo {
  script: string;
  title: string;
  hooks: string[];
  description: string;
  tags: string[];
  thumbnail: string;
}

const viralTitles = {
  facts: [
    "Facts That Will Blow Your Mind",
    "Things You Didn't Know About",
    "Secrets Nobody Tells You",
    "The Truth About",
    "What Happens When",
  ],
  motivation: [
    "This Changed Everything",
    "Why You Need To Start",
    "The Secret To Success",
    "How To Transform Your Life",
    "Stop Doing This Immediately",
  ],
  stories: [
    "The Most Unbelievable Story",
    "What Really Happened",
    "The Dark Truth Behind",
    "The Story That Changed History",
    "You Won't Believe What Happened Next",
  ],
  productivity: [
    "How To 10x Your Productivity",
    "The Method That Changed My Life",
    "Stop Wasting Time On",
    "The Ultimate Guide To",
    "How Successful People",
  ],
  mystery: [
    "The Mystery That Nobody Can Solve",
    "What Scientists Can't Explain",
    "The Unexplained Truth About",
    "The Secret Behind",
    "The Mystery of",
  ],
  science: [
    "The Science Behind",
    "What Scientists Just Discovered",
    "The Shocking Truth About",
    "How Science Proves",
    "The Latest Discovery About",
  ],
};

const viralHooks = {
  facts: [
    "Did you know this one fact could change how you see the world?",
    "Scientists kept this hidden for years...",
    "This sounds impossible, but it's 100% true",
    "Your brain will never be the same after learning this",
  ],
  motivation: [
    "I was broke and hopeless until I learned this one thing...",
    "This is what separates winners from losers",
    "If you're struggling, this is your sign",
    "The successful people don't want you to know this",
  ],
  stories: [
    "This story seems fake, but every word is true",
    "Nobody believed this could happen until...",
    "The most incredible true story you'll hear today",
    "This changed history forever",
  ],
  productivity: [
    "I wasted 10 years before learning this simple trick",
    "Stop making this productivity mistake right now",
    "This productivity hack is too good to keep secret",
    "How I 10x'd my output in 30 days",
  ],
  mystery: [
    "This mystery has baffled experts for decades",
    "Science can't explain what happened here",
    "The truth behind this mystery will shock you",
    "Nobody can solve this puzzle",
  ],
  science: [
    "Scientists just made a breakthrough discovery",
    "This scientific fact sounds impossible",
    "What science reveals about this will shock you",
    "The latest research changes everything",
  ],
};

const scriptTemplates = {
  facts: (topic: string) => `Hook: ${viralHooks.facts[Math.floor(Math.random() * viralHooks.facts.length)]}

Let me share something incredible about ${topic || "the universe"} that most people don't know.

[FACT 1]
First, ${generateRandomFact(topic)}. This is mind-blowing because it completely changes how we understand reality.

[FACT 2]
But it gets even more interesting. ${generateRandomFact(topic)}. Scientists only recently discovered this.

[FACT 3]
And here's the craziest part: ${generateRandomFact(topic)}. This proves that we're living in the most fascinating time in history.

[CLOSING]
If you found this interesting, there's so much more to explore. The world is full of incredible facts waiting to be discovered. What topic should we cover next? Let me know in the comments.

Remember to like and subscribe for more mind-blowing content!`,

  motivation: (topic: string) => `Hook: ${viralHooks.motivation[Math.floor(Math.random() * viralHooks.motivation.length)]}

Listen, if you're watching this, you're already ahead of 99% of people. But let me share something that will take you to the next level.

[STORY SETUP]
I remember when I was stuck, just like you might be right now. Everything seemed impossible. But then I discovered ${topic || "the power of discipline"}.

[TURNING POINT]
Here's what changed: I stopped waiting for motivation and started building systems. Every single day, no matter how I felt, I showed up. And that consistency? It changed everything.

[ACTION STEPS]
Here's exactly what you need to do:
1. Stop making excuses. Nobody cares about your story.
2. Start today. Not tomorrow, not next week. Today.
3. Focus on progress, not perfection.

[CLOSING]
You have everything you need right now to start winning. The only question is: will you? Drop a "YES" in the comments if you're ready to change your life.

Hit that subscribe button if you want more real talk about success.`,

  stories: (topic: string) => `Hook: ${viralHooks.stories[Math.floor(Math.random() * viralHooks.stories.length)]}

This is a story about ${topic || "something extraordinary"} that will leave you speechless.

[SETUP]
It started like any ordinary day. Nobody could have predicted what was about to happen. But sometimes, reality is stranger than any fiction.

[RISING ACTION]
The first sign that something was wrong appeared when ${generateStoryElement()}. People tried to ignore it, but the evidence was undeniable.

[CLIMAX]
Then everything changed. ${generateStoryElement()}. In that moment, everyone realized that nothing would ever be the same again.

[RESOLUTION]
Today, we know the full truth. ${generateStoryElement()}. This story reminds us that the world is full of mysteries, and sometimes the truth is more incredible than we could ever imagine.

[CLOSING]
What do you think really happened? Share your theories in the comments. And if you want more incredible true stories, make sure you're subscribed.`,

  productivity: (topic: string) => `Hook: ${viralHooks.productivity[Math.floor(Math.random() * viralHooks.productivity.length)]}

Let me show you the productivity system that completely transformed how I work.

[PROBLEM]
Most people are busy but not productive. They work 12-hour days but get nothing meaningful done. I was the same until I discovered ${topic || "time blocking"}.

[SOLUTION FRAMEWORK]
Here's the exact system:

Step 1: Plan your day the night before. No exceptions.
Step 2: Identify your ONE most important task.
Step 3: Do that task first thing in the morning. No email, no social media, just deep work.
Step 4: Batch similar tasks together to reduce context switching.
Step 5: Take strategic breaks to maintain peak performance.

[RESULTS]
After 30 days of following this system, my output increased by 10x. I was working fewer hours but achieving more than ever before.

[CLOSING]
The key is consistency. Start with just one of these strategies and build from there. Comment "PRODUCTIVE" if you're ready to level up your game.

Subscribe for more productivity hacks that actually work.`,

  mystery: (topic: string) => `Hook: ${viralHooks.mystery[Math.floor(Math.random() * viralHooks.mystery.length)]}

Today we're diving into one of the most baffling mysteries: ${topic || "the unexplained phenomenon"}.

[MYSTERY SETUP]
For years, experts have tried to explain this. Thousands of theories have been proposed, but none of them fully explain what we're seeing.

[EVIDENCE]
Here's what we know for certain: ${generateMysteryClue()}. This alone is enough to make you question everything you thought you knew.

[THEORIES]
Some believe ${generateMysteryTheory()}. Others think ${generateMysteryTheory()}. But the truth? It might be something nobody has even considered yet.

[DEEP DIVE]
The most compelling evidence suggests ${generateMysteryClue()}. If this is true, it would completely change how we understand reality.

[CLOSING]
What do you think is really going on? Drop your theories in the comments. And if you love unsolved mysteries, you need to subscribe right now.`,

  science: (topic: string) => `Hook: ${viralHooks.science[Math.floor(Math.random() * viralHooks.science.length)]}

Science just revealed something incredible about ${topic || "the human body"} that changes everything.

[DISCOVERY]
Recent research has uncovered something that scientists didn't think was possible: ${generateScientificFact()}. This discovery is revolutionary.

[EXPLANATION]
Here's why this matters: ${generateScientificImplication()}. The implications for humanity are massive.

[DEEPER DIVE]
But it gets even more interesting. Further studies show ${generateScientificFact()}. This could lead to breakthroughs we've only dreamed about.

[FUTURE IMPACT]
In the next decade, this discovery could ${generateFutureImpact()}. We're living in the most exciting time for scientific advancement.

[CLOSING]
What do you think about this discovery? Comment your thoughts below. And subscribe to stay updated on the latest scientific breakthroughs.`,
};

function generateRandomFact(topic?: string): string {
  const facts = [
    `there are more possible iterations of a game of chess than there are atoms in the observable universe`,
    `honey never spoils - archaeologists have found 3000-year-old honey that's still perfectly edible`,
    `a single bolt of lightning contains enough energy to toast 100,000 slices of bread`,
    `your brain uses 20% of your body's energy despite being only 2% of your body mass`,
    `there are more stars in the universe than grains of sand on all of Earth's beaches`,
    `time moves slower for you than for someone taller due to gravitational time dilation`,
  ];
  return facts[Math.floor(Math.random() * facts.length)];
}

function generateStoryElement(): string {
  const elements = [
    `mysterious lights appeared in the sky with no explanation`,
    `documents were discovered that changed everything we thought we knew`,
    `witnesses reported seeing something that shouldn't exist`,
    `an ordinary person made an extraordinary discovery`,
    `the impossible became reality`,
    `technology revealed a hidden truth`,
  ];
  return elements[Math.floor(Math.random() * elements.length)];
}

function generateMysteryClue(): string {
  const clues = [
    `physical evidence that defies our current understanding of science`,
    `multiple independent witnesses reporting the exact same details`,
    `technology detecting something that shouldn't be there`,
    `patterns that are too precise to be coincidental`,
    `documented cases that experts can't debunk`,
  ];
  return clues[Math.floor(Math.random() * clues.length)];
}

function generateMysteryTheory(): string {
  const theories = [
    `it's a natural phenomenon we simply haven't discovered yet`,
    `there's a connection to ancient knowledge we've lost`,
    `it's evidence of something beyond our current scientific understanding`,
    `the answer lies in quantum mechanics`,
    `it's linked to consciousness in ways we don't yet understand`,
  ];
  return theories[Math.floor(Math.random() * theories.length)];
}

function generateScientificFact(): string {
  const facts = [
    `our cells can communicate across distances using quantum entanglement`,
    `the human brain continues to form new neurons well into old age`,
    `our gut bacteria directly influence our mental health and decision-making`,
    `time perception can be altered by changing brain chemistry`,
    `humans have a magnetic sense that we're only now beginning to understand`,
  ];
  return facts[Math.floor(Math.random() * facts.length)];
}

function generateScientificImplication(): string {
  const implications = [
    `it could revolutionize how we treat diseases`,
    `it opens up possibilities we never thought were achievable`,
    `it challenges fundamental assumptions about biology`,
    `it could extend human lifespan significantly`,
    `it proves that reality is far stranger than we imagined`,
  ];
  return implications[Math.floor(Math.random() * implications.length)];
}

function generateFutureImpact(): string {
  const impacts = [
    `revolutionize medicine and healthcare`,
    `change how we understand consciousness`,
    `unlock new technologies we can't even imagine yet`,
    `solve problems that have plagued humanity for centuries`,
    `take us one step closer to understanding the nature of reality itself`,
  ];
  return impacts[Math.floor(Math.random() * impacts.length)];
}

function generateTags(niche: VideoNiche): string[] {
  const commonTags = ["viral", "trending", "2024", "mustwatch", "amazing"];
  const nicheSpecificTags = {
    facts: ["facts", "mindblowing", "science", "knowledge", "educational", "interesting", "didyouknow"],
    motivation: ["motivation", "success", "mindset", "inspiration", "selfimprovement", "productivity", "goals"],
    stories: ["stories", "truecrime", "mystery", "history", "incredible", "unbelievable", "truestory"],
    productivity: ["productivity", "efficiency", "timemanagement", "success", "workfromhome", "tips", "hacks"],
    mystery: ["mystery", "unsolved", "conspiracy", "paranormal", "unexplained", "strange", "mysterious"],
    science: ["science", "discovery", "research", "technology", "innovation", "breakthrough", "scientific"],
  };

  const tags = [...commonTags, ...nicheSpecificTags[niche].slice(0, 8)];
  return tags.sort(() => Math.random() - 0.5).slice(0, 10);
}

function generateDescription(title: string, script: string): string {
  const firstSentence = script.split('\n').find(line => line.trim().length > 50)?.trim() || script.substring(0, 150);

  return `${firstSentence}

In this video, I reveal everything you need to know. This is content you won't find anywhere else!

⏱️ TIMESTAMPS:
0:00 - Introduction
0:15 - The Hook
0:45 - Main Content
2:30 - Key Takeaways
3:00 - Conclusion

💡 KEY POINTS:
✅ Mind-blowing insights
✅ Backed by research
✅ Actionable information
✅ Easy to understand

🔔 SUBSCRIBE for more viral content!
👍 LIKE if you learned something new!
💬 COMMENT your thoughts below!

#Viral #Trending #MustWatch

---
This video is for educational and entertainment purposes.`;
}

export async function POST(request: Request) {
  try {
    const { niche, topic } = await request.json() as { niche: VideoNiche; topic?: string };

    // Generate title
    const titleTemplates = viralTitles[niche];
    const titleTemplate = titleTemplates[Math.floor(Math.random() * titleTemplates.length)];
    const title = topic ? `${titleTemplate} ${topic}` : `${titleTemplate} That Will Change Your Life`;

    // Generate hooks
    const hooks = viralHooks[niche].slice(0, 3);

    // Generate script
    const scriptGenerator = scriptTemplates[niche];
    const script = scriptGenerator(topic || "");

    // Generate tags
    const tags = generateTags(niche);

    // Generate description
    const description = generateDescription(title, script);

    const video: GeneratedVideo = {
      script,
      title,
      hooks,
      description,
      tags,
      thumbnail: "/api/placeholder/1280/720",
    };

    return NextResponse.json(video);
  } catch (error) {
    console.error("Error generating video:", error);
    return NextResponse.json(
      { error: "Failed to generate video" },
      { status: 500 }
    );
  }
}
