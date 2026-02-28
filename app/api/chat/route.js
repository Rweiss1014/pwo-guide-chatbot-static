import { NextResponse } from "next/server";
import { KNOWLEDGE_BASE } from "@/lib/knowledge-base";

const FAQ = [
  {
    keywords: ["6 step", "steps", "workflow", "process", "how to convert", "convert a game", "how do i"],
    answer:
      "Here's the 6-step workflow to convert a vibe-coded game into a PWO:\n\n1. **Import to Replit** — Go to replit.com, Create Repl, Import from GitHub, paste the repository URL [Page 3, Step 1: Import to Replit]\n2. **Paste Converter Prompt** — Open PWO_Converter_Prompt.txt and paste the entire contents into Replit AI chat [Page 3, Step 2: Paste Converter Prompt]\n3. **Verify Build** — Run `npm run build:storyline` and check for the dist-storyline/ folder [Page 3, Step 3: Verify Build]\n4. **Download** — Download the dist-storyline folder as a ZIP and extract locally [Page 3, Step 4: Download]\n5. **Insert in Storyline** — Insert → Web Object → Browse to folder → Select index.html [Page 3, Step 5: Insert in Storyline]\n6. **Publish to Review 360** — You must publish to test; Storyline's preview doesn't support web objects [Page 3, Step 6: Publish to Review 360]",
    citations: [{ page: 3, section: "6-Step Workflow" }],
  },
  {
    keywords: ["3 rules", "csv rules", "csv format", "question format", "questions.csv", "csv column", "columns"],
    answer:
      "The CSV question format has 3 critical rules [Page 5, THE 3 RULES]:\n\n1. **Keep column headers exactly as-is** — Must be: option1, option2, option3, option4 — renaming breaks the game\n2. **Use 0-indexed answers** — Use 0, 1, 2, 3 — NOT 1, 2, 3, 4 — this is the #1 mistake!\n3. **Keep filename as questions.csv** — The game loads from this exact filename — renaming breaks loading\n\n**Required columns:** id, question, option1–option4, correctAnswer (0-based), category, difficulty, explanation [Page 5, Required Columns]\n\n**Best practices:** Save as UTF-8, quote text with commas, keep all required columns. Avoid spaces after commas, empty rows, and 1-based indexing [Page 5, Best Practices]",
    citations: [{ page: 5, section: "CSV Question Format" }],
  },
  {
    keywords: ["troubleshoot", "replit", "error", "problem", "issue", "not working", "stuck", "blocked", "fix"],
    answer:
      "Here are the common Replit AI issues and fixes [Page 4]:\n\n• **AI stops before building dist folder** — Type `npm run build:storyline` in chat or terminal [Page 4, AI stops before building the dist folder]\n• **AI says it's blocked** — Type \"Continue with the build process\" [Page 4, AI says it's blocked or can't continue]\n• **AI makes wrong changes** — Type \"Stop. Let's start over. I need you to create a dist-storyline folder with the built files for Storyline import.\" [Page 4, AI seems confused or makes wrong changes]\n• **Vite 'Host not allowed' error** — Add `server.allowedHosts: true` to vite.config.ts [Page 4, Vite blocks requests / Host not allowed error]\n• **Game not showing after import** — Type \"show me app\" [Page 4, Game not showing in preview after import]\n\n**Pro tips:** Be direct, check the file tree for dist-storyline/ before downloading, refresh if stuck, use the Shell tab [Page 4, Pro Tips]",
    citations: [{ page: 4, section: "Troubleshooting Replit AI" }],
  },
  {
    keywords: ["storyline settings", "storyline setup", "slide size", "player", "configure storyline", "import storyline", "web object"],
    answer:
      "Here are the Storyline settings you need [Page 6, Storyline Settings]:\n\n• **Steps 1-4:** Design → Slide Size → Custom → **1280 × 720**\n• **Steps 5-7:** Home → Player → Features → **Uncheck ALL**\n• **Steps 8-9:** Colors & Effects → **Light theme**\n• **Steps 10-12:** Insert → Web Object → Browse → **Select FOLDER** (not individual file)\n• **Step 13:** Publish to Review 360 (preview won't work)\n\nSee Storyline_Setup_Instructions.pdf for screenshots of each step.",
    citations: [{ page: 6, section: "Storyline Settings" }],
  },
  {
    keywords: ["toolkit", "files", "what's included", "resources", "download", "google drive"],
    answer:
      "The workshop toolkit includes these files [Page 2, Your Toolkit Files]:\n\n• **PWO Guide** (this PDF) — Your reference for today and after\n• **PWO_Converter_Prompt.txt** — Paste into Replit AI to convert React → Storyline PWO\n• **Storyline_Setup_Instructions.pdf** — Screenshots showing exactly how to import\n• **Bonus: Tetris_Game_Prompt.txt** — Vibe coding prompt to build your own game from scratch\n\nAll files are available on Google Drive [Page 2, Your Toolkit Files].\n\n**Starter Repository:** https://github.com/Rweiss1014/Tetris_PWO_Webinar.git — Import this into Replit to follow along [Page 2, Starter Repository]",
    citations: [{ page: 2, section: "Your Toolkit Files" }],
  },
  {
    keywords: ["pwo", "what is", "what does pwo", "portable web object", "why pwo", "matter", "benefits"],
    answer:
      "A PWO (Portable Web Object) is a web-based component that can be embedded into Articulate Storyline courses [Page 1].\n\nThis workshop teaches you how to convert AI-generated (vibe-coded) games into reusable Storyline components with external question banks [Page 2, Overview].\n\n**Why PWOs matter** [Page 6, Why PWOs Matter]:\n• **Reusability** — Build once, deploy across multiple courses\n• **Flexibility** — Update questions without touching code\n• **Engagement** — Transform passive learning into interactive experiences\n• **Speed** — Vibe coding creates in hours, not weeks",
    citations: [
      { page: 1, section: "" },
      { page: 2, section: "Overview" },
      { page: 6, section: "Why PWOs Matter" },
    ],
  },
  {
    keywords: ["vibe cod", "natural language", "generate game", "build game", "create game"],
    answer:
      "Vibe Coding means using natural language to generate complete games [Page 2, Workshop Goals]. Instead of writing code manually, you describe what you want and AI generates it for you.\n\nThe workshop includes a bonus **Tetris_Game_Prompt.txt** file — a vibe coding prompt you can use to build your own game from scratch [Page 2, Your Toolkit Files].\n\nThe key benefit is **speed** — vibe coding creates in hours, not weeks [Page 6, Why PWOs Matter].",
    citations: [
      { page: 2, section: "Workshop Goals" },
      { page: 6, section: "Why PWOs Matter" },
    ],
  },
  {
    keywords: ["best practice", "tips", "advice", "recommend"],
    answer:
      "Here are the best practices from the guide [Page 6, Best Practices]:\n\n• Use PWOs for **reinforcement**, not primary instruction\n• Keep games short — **5 to 10 questions**\n• Always **test on Review 360** before sharing\n• Include **clear instructions** in the game UI\n\nAlso, some pro tips for working with Replit AI [Page 4, Pro Tips]:\n• Be direct — short, clear commands work better than long explanations\n• Check the file tree — verify dist-storyline/ folder exists before downloading\n• Refresh if stuck — sometimes refreshing the page helps\n• Use the shell — you can run commands directly in the Shell tab",
    citations: [
      { page: 6, section: "Best Practices" },
      { page: 4, section: "Pro Tips" },
    ],
  },
  {
    keywords: ["preview", "won't work", "doesn't work", "can't preview", "test"],
    answer:
      "**Important:** Storyline's preview doesn't support web objects. You **must publish to Review 360** to test your PWO [Page 3, Step 6: Publish to Review 360].\n\nThis is a common gotcha — don't worry if nothing shows up in preview mode, that's expected behavior.",
    citations: [{ page: 3, section: "Step 6: Publish to Review 360" }],
  },
  {
    keywords: ["repository", "repo", "github", "starter", "import", "replit"],
    answer:
      "The starter repository is at: https://github.com/Rweiss1014/Tetris_PWO_Webinar.git [Page 2, Starter Repository]\n\nTo import it into Replit: Go to replit.com → Create Repl → Import from GitHub → Paste the repository URL [Page 3, Step 1: Import to Replit]",
    citations: [
      { page: 2, section: "Starter Repository" },
      { page: 3, section: "Step 1: Import to Replit" },
    ],
  },
  {
    keywords: ["contact", "rachel", "emdesigns", "linkedin", "website"],
    answer:
      "You can connect with Rachel Weiss at [Page 6, Contact]:\n\n• **Website:** emdesigns.ai\n• **LinkedIn:** linkedin.com/in/rachel-weiss-50134135",
    citations: [{ page: 6, section: "Contact" }],
  },
  {
    keywords: ["build:storyline", "npm run", "dist-storyline", "build command"],
    answer:
      "To build the PWO, run this command [Page 3, Step 3: Verify Build]:\n\n`npm run build:storyline`\n\nThis creates a **dist-storyline/** folder. Check that this folder exists before downloading [Page 4, Pro Tips].\n\nIf the AI doesn't run the build automatically, type `npm run build:storyline` directly in the Replit chat or terminal [Page 4, AI stops before building the dist folder].",
    citations: [
      { page: 3, section: "Step 3: Verify Build" },
      { page: 4, section: "AI stops before building the dist folder" },
    ],
  },
];

function findBestMatch(message) {
  const lower = message.toLowerCase();

  let bestMatch = null;
  let bestScore = 0;

  for (const faq of FAQ) {
    let score = 0;
    for (const keyword of faq.keywords) {
      if (lower.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch;
  }

  return {
    answer:
      "I can help with questions about the PWO Workshop Guide! Here are some topics I can answer:\n\n• The **6-step workflow** for converting games to PWOs\n• **CSV question format** and the 3 critical rules\n• **Troubleshooting** Replit AI issues\n• **Storyline settings** and setup\n• **Toolkit files** and resources\n• **Why PWOs matter** and best practices\n• The **starter repository** and importing to Replit\n\nTry asking about any of these topics!",
    citations: [],
  };
}

function parseCitations(text) {
  const pattern = /\[Page\s+(\d+)(?:,\s*([^\]]+))?\]/g;
  const citations = [];
  const seen = new Set();
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const page = parseInt(match[1]);
    const section = match[2]?.trim() || "";
    const key = `${page}-${section}`;
    if (!seen.has(key)) {
      seen.add(key);
      citations.push({ page, section });
    }
  }
  return citations;
}

export async function POST(request) {
  try {
    const { message } = await request.json();
    const match = findBestMatch(message);
    const citations = parseCitations(match.answer);

    return NextResponse.json({ answer: match.answer, citations });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { answer: "Sorry, something went wrong. Please try again.", citations: [] },
      { status: 500 }
    );
  }
}
