const form = document.getElementById('logForm');
const errorEl = document.getElementById('formError');
const timeLogEl = document.getElementById('timeLog');
const updateEl = document.getElementById('clientUpdate');

const formatBlocks = (blocksRaw) => {
  return blocksRaw
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map((line, idx) => `${idx + 1}. ${line}`)
    .join('\n');
};

const formatBullets = (raw) => {
  return raw
    .split('\n')
    .map(line => line.replace(/^[-•]\s?/, '').trim())
    .filter(Boolean)
    .map(line => `• ${line}`)
    .join('\n');
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorEl.textContent = '';

  const project = document.getElementById('project').value.trim();
  const date = document.getElementById('date').value;
  const timezone = document.getElementById('timezone').value.trim();
  const blocks = document.getElementById('blocks').value.trim();
  const outputs = document.getElementById('outputs').value.trim();
  const blockers = document.getElementById('blockers').value.trim();
  const nextSteps = document.getElementById('nextSteps').value.trim();

  if (!project || !date || !timezone || !blocks || !outputs) {
    errorEl.textContent = 'Please fill the required fields: project, date, timezone, time blocks, outputs.';
    return;
  }

  const timeLog = `Manual Time Log — ${project}\nDate: ${date}\nTimezone: ${timezone}\n\nTime blocks:\n${formatBlocks(blocks)}\n\nOutputs shipped:\n${formatBullets(outputs)}\n\nBlockers / async wait:\n${blockers ? formatBullets(blockers) : '• None'}\n\nNext steps:\n${nextSteps ? formatBullets(nextSteps) : '• None'}`;

  const clientUpdate = `Update for ${project} (${date}, ${timezone})\n\nWhat I worked on:\n${formatBlocks(blocks)}\n\nWhat shipped:\n${formatBullets(outputs)}\n\nBlockers / waiting on:\n${blockers ? formatBullets(blockers) : '• None'}\n\nNext up:\n${nextSteps ? formatBullets(nextSteps) : '• None'}\n\nIf you want any changes, just reply and I’ll adjust.`;

  timeLogEl.textContent = timeLog;
  updateEl.textContent = clientUpdate;
});

const copyButtons = document.querySelectorAll('[data-copy]');
copyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-copy');
    const text = document.getElementById(targetId).textContent;
    navigator.clipboard.writeText(text).then(() => {
      button.textContent = 'Copied';
      setTimeout(() => (button.textContent = 'Copy'), 1200);
    });
  });
});
