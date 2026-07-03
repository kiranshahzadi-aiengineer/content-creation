#!/usr/bin/env node

/**
 * Facebook Content Generator for Kiran Shahzadi | Gujranwala
 * Generates daily educational content: 3 posts, 5 reels, 3 stories
 */

const fs = require('fs');
const path = require('path');
const { Document, Paragraph, TextRun, HeadingLevel, AlignmentType, Packer } = require('docx');

// Content themes for teacher professional development & tech learning
const themes = {
  posts: [
    'New AI tools for educators',
    'Emerging technologies in education',
    'Professional development and upskilling',
    'ChatGPT and AI integration in teaching',
    'EdTech trends and innovations',
    'Digital skills for modern teachers',
    'Online learning platforms and tools',
    'Teacher transformation through technology'
  ],
  reels: [
    'Quick AI tool demonstrations',
    'Tech tips for teachers (15-30 seconds)',
    'New educational software showcases',
    'AI productivity hacks',
    'Digital classroom tools'
  ],
  stories: [
    'Daily tech learning journey',
    'New tool discoveries',
    'Quick tech tips for educators',
    'Polls about tech adoption'
  ]
};

// Generate timestamp for file naming
function getTimestamp() {
  const now = new Date();
  return now.toISOString().split('T')[0]; // YYYY-MM-DD
}

// Generate Facebook Posts
function generatePosts() {
  const posts = [];

  // Post 1: AI Tool Spotlight
  posts.push({
    type: 'AI Tool Spotlight',
    content: `🤖 AI Tool of the Day: ChatGPT for Educators! 🎓

Fellow teachers, have you explored ChatGPT yet?

How it helps:
✅ Generate lesson plans in minutes
✅ Create quiz questions & worksheets
✅ Brainstorm creative teaching ideas
✅ Translate content for multilingual students
✅ Get instant research assistance

💡 Pro Tip: Use specific prompts like "Create a 45-minute lesson plan on [topic] for [grade level]"

The future of teaching is here. Are you ready? 🚀

#AIforEducators #EdTech #ChatGPT #TeacherTech #FutureOfEducation #GujranwalaTeachers`,
    hashtags: ['AIforEducators', 'EdTech', 'ChatGPT', 'TeacherTech']
  });

  // Post 2: Technology Trend
  posts.push({
    type: 'Tech Trend',
    content: `🌟 New Technology Alert: AI-Powered Grading Tools! 📝

Teachers, imagine cutting grading time by 70%!

New AI tools can now:
📊 Grade multiple-choice & fill-in-blank instantly
📝 Provide feedback on essays & assignments
🎯 Identify learning gaps in student work
📈 Generate progress reports automatically

Tools to explore:
• Gradescope
• Turnitin Feedback Studio
• Google Classroom with AI add-ons
• Microsoft Education AI tools

Time saved = More time for what matters: connecting with students! ❤️

Are you using any AI grading tools? Share your experience! 👇

#EdTech #AIGrading #TeacherProductivity #EducationInnovation #SmartTeaching`,
    hashtags: ['EdTech', 'AIGrading', 'TeacherProductivity', 'EducationInnovation']
  });

  // Post 3: Professional Development Call
  posts.push({
    type: 'Professional Development',
    content: `💪 Fellow Teachers: It's Time to Upskill! 💪

The education landscape is changing FAST. Here's why we need to learn new tech:

🎯 Students are digital natives - we need to speak their language
🌐 Online & hybrid learning is here to stay
🤖 AI is transforming education - be part of the change, not left behind
💼 Tech skills = better teaching opportunities

🚀 Start Small:
Week 1: Explore one new AI tool (ChatGPT, Bard, Claude)
Week 2: Try a digital lesson planning tool
Week 3: Learn one new presentation technique
Week 4: Join an EdTech community online

📚 Free resources:
• Google for Education Training
• Microsoft Educator Center
• Khan Academy for Educators
• YouTube EdTech channels

Remember: Every expert was once a beginner. Start TODAY! 🌟

Who's ready to level up? Drop a 🙋‍♀️ below!

#TeacherDevelopment #LearnNewSkills #EdTechTraining #AI #FutureReady #ProfessionalGrowth`,
    hashtags: ['TeacherDevelopment', 'LearnNewSkills', 'EdTechTraining', 'FutureReady']
  });

  return posts;
}

// Generate Reel Scripts
function generateReels() {
  const reels = [];

  reels.push({
    title: 'ChatGPT for Lesson Planning',
    duration: '20-25 seconds',
    script: `🤖 CHATGPT HACK FOR TEACHERS! 🎓

Prompt: "Create a 45-min lesson plan on [your topic] for grade [X]"

Get in seconds:
✅ Learning objectives
✅ Activities
✅ Assessment ideas
✅ Discussion questions

Stop spending hours on planning! 🚀

#AIforTeachers #ChatGPT #EdTech`,
    visualIdeas: 'Screen recording of ChatGPT generating lesson plan, text appearing on screen, excited teacher reactions',
    hashtags: ['AIforTeachers', 'ChatGPT', 'EdTech', 'LessonPlanning']
  });

  reels.push({
    title: 'New AI Tool: Canva Magic Write',
    duration: '15-20 seconds',
    script: `✨ CANVA JUST GOT SMARTER! ✨

Canva Magic Write =
AI-powered content creator 📝

Type what you need:
"Classroom poster about..."
"Newsletter for parents..."
"Quiz questions on..."

BOOM! Done in seconds! 🎨

#CanvaAI #TeacherTools #EdTech`,
    visualIdeas: 'Quick demo of Canva Magic Write in action, colorful graphics, before/after visuals',
    hashtags: ['CanvaAI', 'TeacherTools', 'DesignAI']
  });

  reels.push({
    title: 'Google Bard for Teachers',
    duration: '20-25 seconds',
    script: `🔍 GOOGLE BARD vs CHATGPT? 🤖

For Teachers, use Bard when you need:
✅ Real-time info (it's connected to Google!)
✅ Multiple draft responses
✅ Export to Google Docs/Sheets
✅ Image analysis (upload & ask!)

Both are FREE! Use BOTH! 🚀

#GoogleBard #AITools #TeacherTech`,
    visualIdeas: 'Split screen comparison, feature highlights, quick demo of each tool',
    hashtags: ['GoogleBard', 'AIComparison', 'EdTech']
  });

  reels.push({
    title: 'AI Grading Tool Demo',
    duration: '25-30 seconds',
    script: `⏱️ GRADE 30 ASSIGNMENTS IN 5 MINUTES? ⏱️

AI Grading Tools are HERE!

Try:
📝 Gradescope (auto-grades MCQs)
📊 Turnitin (feedback suggestions)
🎯 Google Classroom AI (patterns & insights)

More time for teaching!
Less time grading! 💪

#AIGrading #ProductivityHack #TeacherLife`,
    visualIdeas: 'Time-lapse of grading process, before/after comparison, happy teacher celebrating free time',
    hashtags: ['AIGrading', 'TeacherProductivity', 'EdTech']
  });

  reels.push({
    title: 'Free AI Tools Every Teacher Needs',
    duration: '20-30 seconds',
    script: `💰 5 FREE AI TOOLS FOR TEACHERS! 💰

1️⃣ ChatGPT - Lesson planning
2️⃣ Perplexity - Research assistant
3️⃣ Quillbot - Paraphrasing tool
4️⃣ Grammarly - Writing helper
5️⃣ Tome.app - AI presentations

All 100% FREE! 🎉

Bookmark & share! 🔖

#FreeAITools #TeacherResources #EdTech`,
    visualIdeas: 'Quick showcase of each tool logo/interface, energetic music, text overlays with key features',
    hashtags: ['FreeAITools', 'TeacherResources', 'EdTech']
  });

  return reels;
}

// Generate Story Ideas
function generateStories() {
  const stories = [];

  stories.push({
    title: 'New AI Tool Discovery',
    content: '🚀 Just discovered a NEW AI tool! 🚀\n\nPerplexity AI = Better than Google for research!\n\n✅ Cites sources\n✅ No ads\n✅ Conversational\n\nTry it: perplexity.ai\n\nGame changer! 🔥',
    interactive: 'Poll: "Do you use AI tools for lesson prep? Yes/Not Yet"',
    duration: '24 hours'
  });

  stories.push({
    title: 'Tech Learning Journey',
    content: '📚 My Tech Learning This Week 📚\n\nDay 1: Tried ChatGPT ✅\nDay 2: Explored Canva AI ✅\nDay 3: Testing Grammarly ✅\nDay 4: Learning Google Bard ⏳\n\nProgress = Perfection! 💪',
    interactive: 'Question sticker: "What AI tool should I try next?"',
    duration: '24 hours'
  });

  stories.push({
    title: 'Quick Tech Tip',
    content: '💡 TEACHER TECH TIP! 💡\n\nPrompt Formula for ChatGPT:\n\n"Create a [output type] for [grade] about [topic] that includes [specific elements]"\n\nBe specific = Better results! 🎯',
    interactive: 'Emoji slider: "How confident are you with AI tools?" 🤖',
    duration: '24 hours'
  });

  return stories;
}

// Generate Word Document
async function generateWordDocument(posts, reels, stories, timestamp) {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        // Title
        new Paragraph({
          text: `Facebook Content for ${timestamp}`,
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        }),

        // Posts Section
        new Paragraph({
          text: '📝 Posts (3)',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 300, after: 200 }
        }),

        ...posts.flatMap((post, i) => [
          new Paragraph({
            text: `Post ${i + 1}: ${post.type}`,
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 200, after: 100 }
          }),
          new Paragraph({
            text: post.content,
            spacing: { after: 200 }
          }),
          new Paragraph({
            text: `Hashtags: ${post.hashtags.join(' #')}`,
            spacing: { after: 300 },
            children: [
              new TextRun({
                text: `Hashtags: #${post.hashtags.join(' #')}`,
                italics: true,
                color: '0066CC'
              })
            ]
          })
        ]),

        // Reels Section
        new Paragraph({
          text: '🎬 Reels (5)',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 400, after: 200 }
        }),

        ...reels.flatMap((reel, i) => [
          new Paragraph({
            text: `Reel ${i + 1}: ${reel.title}`,
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 200, after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Duration: ', bold: true }),
              new TextRun({ text: reel.duration })
            ],
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Script:', bold: true })
            ],
            spacing: { after: 50 }
          }),
          new Paragraph({
            text: reel.script,
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Visual Ideas: ', bold: true }),
              new TextRun({ text: reel.visualIdeas, italics: true })
            ],
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Hashtags: #${reel.hashtags.join(' #')}`,
                italics: true,
                color: '0066CC'
              })
            ],
            spacing: { after: 300 }
          })
        ]),

        // Stories Section
        new Paragraph({
          text: '📱 Stories (3)',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 400, after: 200 }
        }),

        ...stories.flatMap((story, i) => [
          new Paragraph({
            text: `Story ${i + 1}: ${story.title}`,
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 200, after: 100 }
          }),
          new Paragraph({
            text: story.content,
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Interactive: ', bold: true }),
              new TextRun({ text: story.interactive, italics: true })
            ],
            spacing: { after: 300 }
          })
        ])
      ]
    }]
  });

  return await Packer.toBuffer(doc);
}

// Save content to files
async function saveContent() {
  const timestamp = getTimestamp();
  const outputDir = path.join(__dirname, 'generated-content', timestamp);

  // Create directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Generate and save posts
  const posts = generatePosts();
  fs.writeFileSync(
    path.join(outputDir, 'facebook-posts.json'),
    JSON.stringify(posts, null, 2)
  );

  // Generate and save reels
  const reels = generateReels();
  fs.writeFileSync(
    path.join(outputDir, 'reels-scripts.json'),
    JSON.stringify(reels, null, 2)
  );

  // Generate and save stories
  const stories = generateStories();
  fs.writeFileSync(
    path.join(outputDir, 'stories-ideas.json'),
    JSON.stringify(stories, null, 2)
  );

  // Create a summary markdown file
  const summary = `# Facebook Content for ${timestamp}

## 📝 Posts (3)
${posts.map((post, i) => `### Post ${i + 1}: ${post.type}\n${post.content}\n`).join('\n')}

## 🎬 Reels (5)
${reels.map((reel, i) => `### Reel ${i + 1}: ${reel.title}\n**Duration:** ${reel.duration}\n**Script:**\n${reel.script}\n**Visual Ideas:** ${reel.visualIdeas}\n`).join('\n')}

## 📱 Stories (3)
${stories.map((story, i) => `### Story ${i + 1}: ${story.title}\n${story.content}\n**Interactive:** ${story.interactive}\n`).join('\n')}
`;

  fs.writeFileSync(path.join(outputDir, 'SUMMARY.md'), summary);

  // Generate and save Word document
  const wordBuffer = await generateWordDocument(posts, reels, stories, timestamp);
  fs.writeFileSync(path.join(outputDir, 'SUMMARY.docx'), wordBuffer);

  console.log(`✅ Content generated successfully!`);
  console.log(`📁 Location: ${outputDir}`);
  console.log(`\n📊 Generated:`);
  console.log(`   - 3 Facebook Posts`);
  console.log(`   - 5 Reel Scripts`);
  console.log(`   - 3 Story Ideas`);
  console.log(`   - Word Document (SUMMARY.docx)`);
  console.log(`   - Markdown Summary (SUMMARY.md)`);

  return outputDir;
}

// Main execution
if (require.main === module) {
  saveContent().then(outputPath => {
    console.log(`\n✨ All content ready for posting!`);
    console.log(`\n📖 View summary: ${path.join(outputPath, 'SUMMARY.md')}`);
    console.log(`📄 View Word doc: ${path.join(outputPath, 'SUMMARY.docx')}`);
  }).catch(error => {
    console.error('❌ Error generating content:', error.message);
    process.exit(1);
  });
}

module.exports = { generatePosts, generateReels, generateStories, saveContent };
