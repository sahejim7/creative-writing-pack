const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// This is a placeholder for your AI model call
async function runAgent(agentId, taskInstruction, inputData) {
  const agentFile = `agents/${agentId}.md`;
  const agentContent = fs.readFileSync(agentFile, 'utf8');
  console.log(`\n--- Running Agent: ${agentId} ---`);
  console.log(`--- With Task: ${taskInstruction.title} ---`);
  console.log('--- Input Data:', JSON.stringify(inputData, null, 2));
  
  // In a real system, you would make an API call to an LLM here
  // using agentContent, taskInstruction.instruction, and inputData.
  
  console.log('--- Agent produced output (simulated) ---');
  // We'll return a placeholder that mimics the expected structure.
  return { success: true, output: `[Simulated output for ${taskInstruction.title}]` };
}

async function runWorkflow(templatePath, startPrompt) {
  try {
    const projectTemplate = yaml.load(fs.readFileSync(templatePath, 'utf8'));
    let sharedContext = { workflow: { start_prompt: startPrompt } };

    for (const stage of projectTemplate.workflow.stages) {
      console.log(`\n================================`);
      console.log(`Executing Stage: ${stage.id} (${stage.description})`);
      console.log(`================================`);

      const stageTemplatePath = path.join(path.dirname(templatePath), stage.template);
      const stageTemplate = yaml.load(fs.readFileSync(stageTemplatePath, 'utf8'));
      
      const agentId = stageTemplate.agent.replace('@', '');

      for (const task of stageTemplate.tasks) {
        const taskFilePath = path.join(__dirname, task.instruction);
        const taskFileContent = fs.readFileSync(taskFilePath, 'utf8');
        const taskInstruction = { title: path.basename(taskFilePath), instruction: taskFileContent }; // Simplified
        
        const inputData = {};
        if (task.input) {
          task.input.forEach(inp => {
            const sourceParts = inp.source.replace(/{{|}}/g, '').split('.');
            let contextValue = sharedContext;
            sourceParts.forEach(part => {
              contextValue = contextValue ? contextValue[part] : undefined;
            });
            inputData[inp.name] = contextValue;
          });
        }

        const result = await runAgent(agentId, taskInstruction, inputData);

        if (task.output) {
          if (!sharedContext[stage.id]) sharedContext[stage.id] = {};
          if (!sharedContext[stage.id].output) sharedContext[stage.id].output = {};
          task.output.forEach(out => {
            sharedContext[stage.id].output[out.name] = result.output;
          });
        }
      }
    }

    console.log('\n✅ Workflow Complete! Final Shared Context:');
    console.log(JSON.stringify(sharedContext, null, 2));
  } catch (error) {
    console.error('❌ Workflow failed:', error.message);
  }
}

module.exports = { runWorkflow };