import { reducedMotion } from './motion';

interface Agent { readonly title: string; readonly first: string; readonly add: (plugin: string) => string }

const agents: Readonly<Record<string, Agent>> = {
  claude: { title: 'Claude Code', first: 'claude plugin marketplace add Helms-AI/ferro-marketplace', add: plugin => `claude plugin install ${plugin}@ferro` },
  codex: { title: 'Codex', first: 'codex plugin marketplace add Helms-AI/ferro-marketplace', add: plugin => `codex plugin add ${plugin}@ferro` },
  agy: { title: 'Antigravity', first: 'git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git && \\\ncd ferro-marketplace/plugins', add: plugin => `agy plugin install ./${plugin}` }
};

/** Prints one install line for the chosen blocks and agent. */
export function startPress(): void {
  const form = document.querySelector<HTMLFormElement>('.hero');
  const code = form?.querySelector('.sheet code');
  const count = form?.querySelector('.count');
  if (!form || !code || !count) return;
  const print = (): void => {
    const data = new FormData(form);
    const agent = agents[String(data.get('agent'))];
    if (!agent) return;
    const plugins = data.getAll('plugin').map(String);
    code.textContent = [agent.first, ...plugins.map(agent.add)].join(' && \\\n');
    count.textContent = plugins.length === 0 ? `Only the marketplace, for ${agent.title}` : `${plugins.length} ${plugins.length === 1 ? 'plugin' : 'plugins'} for ${agent.title}`;
  };
  form.addEventListener('change', () => {
    print();
    if (!reducedMotion.matches) code.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420, easing: 'cubic-bezier(.2, .7, .2, 1)' });
  });
  form.addEventListener('submit', event => { event.preventDefault(); });
  print();
}
