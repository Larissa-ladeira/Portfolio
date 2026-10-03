import os

path = r'C:\Users\laris\OneDrive\Desktop\estudos\Portfólio\index.html'
with open(path, 'r', encoding='utf-8') as f:
    html = f.read()

projetos_html = '''
            <article class="project-card" data-category="fullstack" data-id="crm">
                <figure class="project-thumb">
                    <img src="imagem/CRM-grande.png" alt="Sistema CRM - Gestão de Clientes e Serviços" loading="lazy" decoding="async">
                    <figcaption class="project-overlay">
                        <button class="btn btn-fab" type="button" data-open="crm" aria-label="Ver detalhes do Sistema CRM">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>
                    </figcaption>
                </figure>
                <div class="project-meta">
                    <div class="project-tags">
                        <span class="tag fullstack">Full Stack</span>
                        <span class="tag">JavaScript</span>
                        <span class="tag">JWT</span>
                        <span class="tag">Chart.js</span>
                    </div>
                    <h3 class="project-title">Sistema CRM — Gestão de Clientes e Serviços</h3>
                    <p class="project-desc">Sistema web completo para clientes, serviços e controle financeiro com dashboard analítico.</p>
                    <div class="project-links">
                        <a href="https://github.com/Larissa-ladeira/Sistema-CRM-Gestao-de-Clientes-e-Servicos" target="_blank" rel="noopener" class="link">GitHub</a>
                        <a href="https://crm-cdastro-funcionarios.onrender.com/" target="_blank" rel="noopener" class="link">Demo</a>
                    </div>
                </div>
            </article>
'''

# Inserir todos (resumido por praticidade - vou reaplicar completo)
html_new = html.replace('<div class="project-grid" id="project-grid"></div>', '<div class="project-grid" id="project-grid">\n' + projetos_html + '\n            </div>')

with open(path, 'w', encoding='utf-8') as f:
    f.write(html_new)
print('ok')
