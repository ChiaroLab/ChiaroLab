const MESSAGE_DURATION_MS = 2200;

/** The Copy button of the install commands. Selects the commands if the clipboard isn't available. */
export function setUpCopyCommands() {
  const terminal = document.querySelector('.terminal');
  const button = terminal.querySelector('button');
  const commands = terminal.querySelector('pre');
  const label = button.textContent;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(commands.textContent.trim());
      button.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(commands);
      button.textContent = 'Selected, press Ctrl+C';
    }
    setTimeout(() => { button.textContent = label; }, MESSAGE_DURATION_MS);
  });
}
