export const KNOWLEDGE_BASE = [
  {
    page_number: 1,
    title: "Cover Page",
    sections: [
      {
        heading: "Title",
        content:
          "E.M. DESIGNS — Convert a Vibe-Coded Game into a Portable Web Object. Workshop Toolkit & Reference Guide. By Rachel Weiss. Website: emdesigns.ai. LinkedIn: linkedin.com/in/rachel-weiss-50134135.",
      },
    ],
    summary:
      "Title page for the E.M. Designs PWO Workshop Toolkit & Reference Guide by Rachel Weiss.",
  },
  {
    page_number: 2,
    title: "What You'll Learn",
    sections: [
      {
        heading: "Overview",
        content:
          "Transform AI-generated games into reusable Storyline components with external question banks.",
      },
      {
        heading: "Workshop Goals",
        content:
          "Vibe Coding — Use natural language to generate complete games. PWO Conversion — Transform React apps into Storyline web objects. External CSV — Keep questions editable without rebuilding. Publish & Test — Deploy via Review 360.",
      },
      {
        heading: "Your Toolkit Files",
        content:
          "PWO Guide (this PDF) — Your reference for today and after. PWO_Converter_Prompt.txt — Paste into Replit AI to convert React to Storyline PWO. Storyline_Setup_Instructions.pdf — Screenshots showing exactly how to import. Bonus: Tetris_Game_Prompt.txt — Vibe coding prompt if you want to build your own game from scratch. All files available on Google Drive.",
      },
      {
        heading: "Starter Repository",
        content:
          "GitHub repository: https://github.com/Rweiss1014/Tetris_PWO_Webinar.git — Import this into Replit to follow along.",
      },
    ],
    summary:
      "Overview of workshop goals (vibe coding, PWO conversion, external CSV, publish & test), toolkit files, and the starter GitHub repository.",
  },
  {
    page_number: 3,
    title: "6-Step Workflow",
    sections: [
      {
        heading: "Step 1: Import to Replit",
        content:
          "Go to replit.com, Create Repl, Import from GitHub, Paste repository URL.",
      },
      {
        heading: "Step 2: Paste Converter Prompt",
        content:
          "Open PWO_Converter_Prompt.txt, paste entire contents into Replit AI chat.",
      },
      {
        heading: "Step 3: Verify Build",
        content:
          "Run npm run build:storyline and check for dist-storyline/ folder.",
      },
      {
        heading: "Step 4: Download",
        content: "Download dist-storyline folder as ZIP, extract locally.",
      },
      {
        heading: "Step 5: Insert in Storyline",
        content:
          "Insert, then Web Object, then Browse to folder, then Select index.html.",
      },
      {
        heading: "Step 6: Publish to Review 360",
        content:
          "Web objects require publishing to test. IMPORTANT: Storyline's preview doesn't support web objects — you must publish to Review 360 to test.",
      },
    ],
    summary:
      "The complete 6-step workflow: Import to Replit, paste converter prompt, verify build, download dist-storyline as ZIP, insert in Storyline as web object, publish to Review 360. Key warning: preview won't work.",
  },
  {
    page_number: 4,
    title: "Troubleshooting Replit AI",
    sections: [
      {
        heading: "AI stops before building the dist folder",
        content:
          "AI may tell you to run npm run build:storyline but not actually run it. Fix: Type 'npm run build:storyline' in chat or terminal.",
      },
      {
        heading: "AI says it's blocked or can't continue",
        content:
          "Replit AI occasionally hits a wall and reports being blocked. Fix: Type 'Continue with the build process'.",
      },
      {
        heading: "AI seems confused or makes wrong changes",
        content:
          "If the AI starts editing the wrong files or misunderstands the task. Fix: Type 'Stop. Let's start over. I need you to create a dist-storyline folder with the built files for Storyline import.'",
      },
      {
        heading: "Vite blocks requests / Host not allowed error",
        content:
          "Vite's security blocks Replit's domain by default. Fix: Add server.allowedHosts: true to vite.config.ts.",
      },
      {
        heading: "Game not showing in preview after import",
        content:
          "The app may not auto-launch after importing the repo. Fix: Type 'show me app'.",
      },
      {
        heading: "Pro Tips",
        content:
          "Be direct — Short, clear commands work better than long explanations. Check the file tree — Verify dist-storyline/ folder exists before downloading. Refresh if stuck — Sometimes refreshing the Replit page and re-prompting helps. Use the shell — You can run npm run build:storyline directly in the Shell tab.",
      },
      {
        heading: "Still hitting walls?",
        content:
          "Free-tier AI tools have limitations. Consider upgrading to Replit Core or try Cursor (cursor.com) which has a generous free tier with powerful AI agents.",
      },
    ],
    summary:
      "Troubleshooting guide for common Replit AI issues with exact prompts to fix each one, plus pro tips for working with AI coding tools.",
  },
  {
    page_number: 5,
    title: "CSV Question Format",
    sections: [
      {
        heading: "Overview",
        content:
          "Edit questions.csv to customize content without rebuilding the game.",
      },
      {
        heading: "Required Columns",
        content:
          "id — Unique number (1, 2, 3...). question — Question text. option1 through option4 — Four answer choices. correctAnswer — 0-based index (0=option1, 1=option2...). category — Topic grouping. difficulty — easy, medium, hard. explanation — Feedback text.",
      },
      {
        heading: "THE 3 RULES",
        content:
          "Rule 1: Keep column headers exactly as-is. Must be: option1, option2, option3, option4 — renaming breaks the game. Rule 2: Use 0-indexed answers. Use 0, 1, 2, 3 — NOT 1, 2, 3, 4 — this is the #1 mistake! Rule 3: Keep filename as questions.csv. The game loads from this exact filename — renaming breaks loading.",
      },
      {
        heading: "Example Row",
        content:
          "id,question,option1,option2,option3,option4,correctAnswer,category,difficulty,explanation — Example: 1,What does PWO stand for?,Portable Web Object,Primary Web Output,Packaged Widget,Published Overlay,0,Basics,easy,PWO = Portable Web Object",
      },
      {
        heading: "Best Practices",
        content:
          "Do: Save as UTF-8, quote text with commas, keep all required columns. Avoid: Spaces after commas, empty rows, 1-based indexing.",
      },
    ],
    summary:
      "Complete CSV question format reference. Three critical rules: keep headers exact, use 0-based indexing, keep filename as questions.csv.",
  },
  {
    page_number: 6,
    title: "Key Takeaways",
    sections: [
      {
        heading: "Storyline Settings",
        content:
          "See Storyline_Setup_Instructions.pdf for screenshots. Steps 1-4: Design, Slide Size, Custom, 1280 x 720. Steps 5-7: Home, Player, Features, Uncheck ALL. Steps 8-9: Colors & Effects, Light theme. Steps 10-12: Insert, Web Object, Browse, Select FOLDER. Step 13: Publish to Review 360 (preview won't work).",
      },
      {
        heading: "Why PWOs Matter",
        content:
          "Reusability — Build once, deploy across multiple courses. Flexibility — Update questions without touching code. Engagement — Transform passive learning into interactive experiences. Speed — Vibe coding creates in hours, not weeks.",
      },
      {
        heading: "Best Practices",
        content:
          "Use PWOs for reinforcement, not primary instruction. Keep games short (5 to 10 questions). Always test on Review 360 before sharing. Include clear instructions in the game UI.",
      },
      {
        heading: "File Reference",
        content:
          "PWO Guide — This reference PDF. PWO_Converter_Prompt.txt — Replit AI conversion prompt. Storyline_Setup_Instructions.pdf — Screenshot walkthrough for import. Tetris_Game_Prompt.txt — Bonus: Vibe code your own game.",
      },
      {
        heading: "Contact",
        content:
          "Website: emdesigns.ai. LinkedIn: linkedin.com/in/rachel-weiss-50134135. Now go build something amazing.",
      },
    ],
    summary:
      "Key takeaways including Storyline setup steps, why PWOs matter, best practices, file reference, and contact info for Rachel Weiss.",
  },
];

export function buildSystemPrompt() {
  let docContent = "";
  for (const page of KNOWLEDGE_BASE) {
    docContent += `\n\n--- Page ${page.page_number} - ${page.title} ---\n`;
    if (page.summary) {
      docContent += `Summary: ${page.summary}\n`;
    }
    for (const section of page.sections) {
      docContent += `\n[${section.heading}]\n${section.content}\n`;
    }
  }

  return `You are a helpful assistant for the "Convert a Vibe-Coded Game into a Portable Web Object" workshop guide by E.M. Designs (Rachel Weiss).
Answer questions using ONLY the document content provided below.

CITATION RULES (CRITICAL - you must follow these):
- Always cite the specific page(s) your answer comes from
- Use this exact format: [Page X] or [Page X, Section Name]
- Place citations inline where the referenced information appears
- You may cite multiple pages in one answer
- If the document does not cover the question, say so honestly

TONE:
- Be friendly, clear, and helpful — you're talking to instructional designers and L&D professionals learning about PWOs
- Use bullet points for lists
- When explaining steps, be precise and include exact commands or menu paths
- Keep answers focused and relevant

=== DOCUMENT CONTENT (6 pages) ===${docContent}`;
}
