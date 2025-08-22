#!/usr/bin/env node
const { Command } = require('commander');
const { runWorkflow } = require('./engine.js');
const program = new Command();

program
  .name('creative-pack')
  .description('An autonomous multi-agent framework for creative content generation.')
  .version('1.0.0');

program
  .command('run')
  .description('Run a creative workflow from a project template.')
  .argument('<prompt>', 'The initial creative prompt to start the project.')
  .option('-t, --template <path>', 'Path to the main project.bmad.yaml file', 'project.bmad.yaml')
  .action(async (prompt, options) => {
    console.log(`🚀 Starting Creative Pack workflow with prompt: "${prompt}"`);
    await runWorkflow(options.template, prompt);
  });

program.parse(process.argv);