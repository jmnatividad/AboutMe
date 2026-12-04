const assert = require('node:assert/strict');
const fs = require('node:fs');

const homepage = fs.readFileSync('index.html', 'utf8');
const scripts = fs.readFileSync('app.js', 'utf8');
const caseStudies = fs.existsSync('case-studies.html')
  ? fs.readFileSync('case-studies.html', 'utf8')
  : '';

assert.match(homepage, /<h1[^>]*>[\s\S]*Jeric Marx Natividad[\s\S]*I build web apps that solve real problems/i);
assert.match(homepage, /<section class="hero page-section" id="hero"/i);
assert.match(homepage, /<section class="intro-grid page-section" id="about"/i);
assert.match(homepage, /media\/jeric-marx-natividad-resume\.pdf/i);
assert.match(homepage, /class="resume-icon"[\s\S]*target="_blank"[\s\S]*View résumé PDF in a new tab/i);
assert.match(homepage, /Email me[\s\S]*Connect on LinkedIn/i);
assert.match(homepage, /AI agents and agentic AI workflows with tools such as ChatGPT\/Codex, Claude/i);
assert.match(homepage, /class="ai-practice-grid"[\s\S]*<h3>Explore<\/h3>[\s\S]*<h3>Build<\/h3>[\s\S]*<h3>Test<\/h3>[\s\S]*<h3>Review<\/h3>/i);
assert.match(homepage, /<h3>Visit Camsur<\/h3>[\s\S]*?<h3>JFS House of Flowers<\/h3>/i);
assert.match(homepage, /Problem[\s\S]*Contribution[\s\S]*Shipped/i);
assert.match(homepage, /accepted payment[\s\S]*confirm bookings automatically/i);
assert.doesNotMatch(homepage, /For this portfolio|Designed and built with HTML, CSS &amp; JavaScript|What I bring to a project/i);
assert.match(homepage, /skip-link/i);
assert.doesNotMatch(homepage, /id="certifications"|Credentials go here/i);
assert.match(homepage, /srcset="[^"]+Portfolio\/Previews/i);
assert.match(homepage, /case-studies\.html#visit-camsur/i);
assert.match(caseStudies, /id="visit-camsur"[\s\S]*payment provider could accept a payment/i);
assert.match(caseStudies, /<h2>Work that turns messy workflows into usable systems\.<\/h2>/i);
assert.doesNotMatch(caseStudies, /available project facts/i);
assert.match(caseStudies, /webhook handling[\s\S]*automatically confirms the booking/i);
assert.match(caseStudies, /package pricing[\s\S]*amount charged to the customer/i);
assert.match(caseStudies, /visit-camsur-demo[\s\S]*media\/visit-camsur-demo\.mp4/i);
assert.match(caseStudies, /index\.html#contact">Get in touch/i);
assert.match(caseStudies, /id="visit-camsur"[\s\S]*View full-size/i);
assert.match(scripts, /menuButton\.focus\(\)/i);
assert.match(scripts, /aria-current/i);
assert.match(scripts, /location\.hash[\s\S]*scrollIntoView/i);
assert.equal((homepage.match(/<h1\b/g) || []).length, 1);
assert.equal((caseStudies.match(/class="case-study page-section"/g) || []).length, 5);
const localReferences = `${homepage}\n${caseStudies}`;
for (const source of localReferences.matchAll(/(?:src|href)="(Img\/[^"#]+|media\/[^"#]+|case-studies\.html)"/g)) {
  assert.equal(fs.existsSync(source[1]), true, `missing local asset: ${source[1]}`);
}

console.log('portfolio smoke checks passed');
