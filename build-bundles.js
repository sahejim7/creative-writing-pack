const fs = require('fs');
const path = require('path');
const { globSync } = require('glob');

const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

console.log('Building full-pack.txt bundle...');

let fullBundleContent = `
# Creative Writing Expansion Pack - Full Bundle
# Version: 1.0.0
# Instructions for AI: Your critical operating instructions are contained in this document.
# Embody the persona of the BMad-Orchestrator and use the available agents and tasks to fulfill the user's creative writing goals.
# Start by greeting the user and asking for their creative prompt.
`;

const agentFiles = globSync('agents/*.md');
agentFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  fullBundleContent += `\n\n--- FILE: ${file} ---\n\n${content}`;
});

const taskFiles = globSync('tasks/*.md');
taskFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  fullBundleContent += `\n\n--- FILE: ${file} ---\n\n${content}`;
});

fs.writeFileSync(path.join(distDir, 'full-pack.txt'), fullBundleContent);
console.log('✅ Successfully created dist/full-pack.txt');