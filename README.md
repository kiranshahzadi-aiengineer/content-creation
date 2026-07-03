# Facebook Content Generator
**Daily automated AI & EdTech content for Kiran Shahzadi | Gujranwala**

Generates professional development content for teachers daily:
- 📝 3 Facebook Posts (AI tools, new technologies, upskilling)
- 🎬 5 Reel Scripts (AI demos, tech tips, tool comparisons)
- 📱 3 Story Ideas (tech learning journey, new discoveries)

## 🎯 Content Focus

**Target Audience**: Teachers and educators  
**Topics**: 
- AI tools for education (ChatGPT, Bard, Claude, etc.)
- New technologies entering the education market
- Professional development and upskilling
- EdTech trends and innovations
- Encouraging teachers to learn new skills

## 🚀 Quick Start

### Generate Content Manually
```bash
cd C:\Users\pc\Desktop\facebook-content-agent
node generate-content.js
```

### View Generated Content
Content is saved in `generated-content/YYYY-MM-DD/`:
- `facebook-posts.json` - 3 ready-to-post text posts
- `reels-scripts.json` - 5 reel scripts with visual ideas
- `stories-ideas.json` - 3 story concepts with interactive elements
- `SUMMARY.md` - Human-readable overview of all content

## 📅 Automatic Daily Generation

The agent is scheduled to run **every day at 8:00 AM** automatically.
- Generated content appears in the `generated-content` folder
- Review and post the content to your Facebook page

## 📋 Content Types

### Posts (3 daily)
- Teaching tips and methodologies
- Subject-specific content (Science, Math, Urdu)
- Student motivation and inspiration
- All with relevant hashtags

### Reels (5 daily)
- 15-30 second scripts
- Memory hacks and study tips
- Quick subject lessons
- Visual ideas included for each reel

### Stories (3 daily)
- Morning motivation
- Quick tips and reminders
- Behind-the-scenes teaching moments
- Interactive elements (polls, questions, sliders)

## 🎨 Customization

Edit `generate-content.js` to:
- Change content themes
- Adjust posting tone
- Add new content types
- Modify hashtags

## 📱 Posting to Facebook

### Manual Method (Current)
1. Open generated content files
2. Copy content from `SUMMARY.md`
3. Post manually to your Facebook page

### Automated Method (Advanced - Requires Setup)
To automatically post to Facebook:
1. Create a Facebook Developer account
2. Get Page Access Token for your page
3. Install additional package: `npm install axios`
4. Uncomment the Facebook API section in the script
5. Add your access token to environment variables

## 📂 Folder Structure
```
facebook-content-agent/
├── generate-content.js    # Main generator script
├── package.json          # Project configuration
├── README.md            # This file
└── generated-content/   # Output folder (created automatically)
    └── YYYY-MM-DD/     # Daily folders
        ├── facebook-posts.json
        ├── reels-scripts.json
        ├── stories-ideas.json
        └── SUMMARY.md
```

## 🔧 Troubleshooting

**Content not generating?**
- Check if Node.js is installed: `node --version`
- Run manually: `node generate-content.js`
- Check the console for error messages

**Want different content?**
- Edit the `themes` object in `generate-content.js`
- Modify the generate functions for custom content

## 📞 Support
For issues or customization requests, contact the developer.

---
**Note:** This generates content for review. You'll still need to post it to Facebook manually or set up Facebook API integration.
