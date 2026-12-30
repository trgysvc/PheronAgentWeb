# Notas de atualização

Todas as alterações notáveis deste projeto são documentadas neste arquivo.

O formato é baseado no [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), e este projeto adere ao [Versionamento Semântico](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-30

### Adicionado
- **Dashboards HTML Interativos Offline (`dashboard_builder`)** — Painéis HTML autônomos com grades KPI, tabelas ordenáveis, gráficos SVG e pré-visualização no chat.
- **Ditado por Voz e Coach Multilíngue** — Ditado no dispositivo pela barra de entrada com seletor rápido de 5 idiomas (`TR`, `EN`, `DE`, `FR`, `ES`) e presets TTS (`0.8×`, `1.0×`, `1.15×`).
- **Links Clicáveis e Cartões de Ação** — Todo arquivo criado inclui um link clicável e cartão **Abrir / Mostrar no Finder**.
- **Edição de Vídeo Headless e Transcrição Local** — `video_processor` (FFmpeg / VideoToolbox / Apple Vision, `yt-dlp`) e `media_transcribe` (Whisper / Apple Speech local com exportação `.srt`, `.vtt`, `.ass`).
- **32 Pacotes de Especialidade e System Design** — Expandido para **32 pacotes**: **Design Gráfico**, **Three.js & WebGL 3D**, **Motion 2D & Manim**, **Tutor de Idiomas** (CEFR A1–C2), **Engenharia de Jogos** (Godot 4, Unity 6, Unreal 5.9) e **Treinador Fitness** (treinos em casa/academia, RPE/RIR, trocas de equipamento, rastreador HTML5).
- **96 Ferramentas Nativas: Unity 6 MCP, ArchiCAD BIM e Apps Padrão** — Adicionados `unity_engine_tool`, `archicad_bim_tool`, suporte **Unreal Engine 5.9**, consulta/alteração de apps padrão no macOS e blocos Blender 5.2 Cycles.

### Corrigido
- **Barra Lateral, Falha no Microfone e Estabilidade** — Corrigida a troca de conversas na barra lateral, chaves de privacidade de microfone/fala, loops de repetição e rótulos de etapas com falha.
- **Roteamento de ferramentas, integridade de documentos e polimento de UI** — Corregidos o bloqueio de idioma-alvo no Tutor de Idiomas, quebras de linha com escape duplo no `write_file`, rótulos prematuros de etapa concluída, contagem real de ferramentas ativas/totais na Barra de Menus e Analytics, seleção/cópia completa de respostas, cálculo matemático local instantâneo em linguagem natural e layout de Ajustes → AI.

## [1.1.1] - 2026-12-15

### Adicionado
- **Pheron Agent Remote para iPhone (iOS 26)** — App complementar em Wi-Fi local com pareamento QR (TLS 1.3 + Secure Enclave), espelhamento de chat/aprovações, progresso, Local Push e suporte EN/TR.
- **26 pacotes de especialidade integrados e 7 perfis de função** — Playbooks sob demanda em 9 áreas (0 tokens extras em conversas comuns) com busca, filtros, prévia e escolha no Onboarding.
- **Importação/exportação `agentskills.io` e `.skillsbundle`** — Inspeção prévia de segurança, symlinks e scripts em **Settings → AI → Skills Options…**, evidências **Origin & Impact**, aviso **Broad scope**, **Undo** e **Disable / Enable / Delete / Export…**.
- **Integrações do Xcode 27.3** — Fluxo String Catalog (`.xcstrings`) em `xcode_mcp_tool`, suporte oficial `xcrun lldb-mcp` (`lldb_mcp_tool`), **Import from Xcode…** (`xcrun agent skills export`) e indexação local CoreSpotlight / App Intents 27.3.
- **Verificação inteligente de registros (Record Verification)** — O modelo local valida lembretes de Mail, Notas e WhatsApp antes da exibição, com calibração automática (20 casos) ou **Verify Now**.
- **Polar.sh MCP (`polar_tool`) e 108 ferramentas** — Servidor remoto oficial Polar.sh (OAuth Production e Sandbox); 32 serviços e 108 ferramentas no total.
- **Localização híbrida (`get_current_location`)** — Cidade/bairro somente leitura (nunca coordenadas brutas) para perguntas locais.
- **Guias integrados e documentos legais em turco** — Guias completos (EN/TR) e documentos legais turcos.

### Melhorado
- **Ajustes em 11 abas e Apple HIG** — **Automations** e **Timeline** reunidos em **Settings → Advanced**, gestão de habilidades em **Settings → AI → Skills Options…** e janela Cost ajustada.
- **Inferência 100% local** — Roteamento em nuvem (OpenRouter) removido.
- **Aprendizado mais seguro** — Chaves ausentes, apps offline e aprovações recusadas nunca viram regras.

### Corrigido
- **Crash `SIGSEGV` em `AccessibilityTool`** — Consultas à própria janela agora rodam com segurança na main thread.
- **Deduplicação de `browser_snapshot`** — Inspeções ao vivo não são mais bloqueadas após cliques ou atualizações.
- **Barra de menus ao abrir** — Responde imediatamente na inicialização.
- **Roteamento, parser e status** — Roteamento mais preciso, tags HTML/JSX/Swift preservadas, textos negativos em etapas falhas e horários relativos ao vivo.
- **Notas, imagens, manchetes web e pacotes de especialidade** — Listar notas não falha mais com erro de AppleScript; texto, números e códigos em imagens são lidos com exatidão pelo reconhecimento de texto no dispositivo; perguntas sobre manchetes são respondidas a partir da página já aberta; tarefas de pacotes de especialidade vão para o especialista certo, entregam um documento completo com marcadores em vez de um título ou perguntas, e terminam assim que o documento é salvo.

## [1.1.0] - 2026-12-08

### Adicionado
- **Agente de relatórios** — Os relatórios seguem agora um processo de pesquisa fixo: vários motores de busca, páginas realmente lidas, um registro de evidências e cada frase escrita a partir de uma fonte citada e verificada antes da entrega. Fontes oficiais são verificadas no Wikidata, você pode aprovar primeiro o plano de pesquisa (Ajustes > General > Reports) e um relatório interrompido ainda entrega as seções já escritas.
- **Análise mensal de tarefas e custos** — Ajustes > Custo mostra um resumo mensal e um relatório em três abas (Tarefas por categoria, Eficiência e medição, Canais, modelos e dias) com o consumo de energia medido pela sua própria tarifa, além de exportação em Markdown. O agente responde "quanto custou este mês?" com a nova ferramenta `monthly_cost_report`.
- **Visão no modelo principal** — Modelos que trazem uma torre de visão (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) carregam com suporte a imagens e respondem eles mesmos a perguntas sobre imagens, sem um segundo modelo na memória — incluindo o Qwen3.5 9B em Macs de 16 GB.
- **Infraestrutura de LLM e catálogo** — MLX atualizado para mlx-swift 0.33.0 / mlx-swift-lm 3.33.0; os modelos carregam exatamente como foram publicados, com as configurações de amostragem do próprio editor, e o motor decide se um modelo pode rodar antes de qualquer download. Novos: Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder e MiniCPM5 2B.
- **Memória que aprende sozinha** — O aprendizado em segundo plano espera 45 segundos de inatividade, as habilidades aprendidas são validadas antes de salvar, cada atualização mantém a versão anterior e habilidades que falham são reparadas ou aposentadas automaticamente.
- **Edição de áudio sem interface (`audio_processor`)** — Redução de ruído, normalização, corte, fade, EQ, compressor, tempo, tom e remoção de silêncio com FFmpeg, sem abrir nenhum editor de áudio, além de um motor completo e não destrutivo de tags ID3v2.3/2.4.
- **Integrações Adobe e CAD** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS e um motor local de AutoCAD / DXF com exportação SVG.
- **Central de conexões e MCP Dual-Era** — Teste de conexão para os 31 serviços, um botão para a página de chaves ou o portal de desenvolvedores onde uma chave ou app é necessária, e cópia da Redirect URI com um clique; as conexões MCP negociam primeiro o protocolo 2026-07-28, com fallback automático. 105 ferramentas no total.
- **Exportar diagnóstico anônimo** (Ajustes > Privacidade) — Um pacote de suporte higienizado, sem histórico de conversas, caminhos, e-mails ou tokens.
- **Visualização de atividade ao vivo e menu Janela** — Uma tarefa em execução mostra um cartão recolhível com cada etapa, uma prévia ao vivo do raciocínio e números reais de cache e velocidade; o app ganha um menu Janela padrão (Minimizar, Zoom, Chat ⌘0, Trazer Tudo para a Frente) e Fechar ⌘W.
- **Aprovar uma vez, Aprovar sempre ou Cancelar** — Ações de alto risco mostram botões abaixo do cartão de aprovação (no app "Approve Once", "Always Approve", "Cancel"). "Always Approve" guarda a aprovação para esse tipo de ação; Ajustes > Security mostra quantas estão guardadas e Manage… as lista para remover qualquer uma.
- **Respostas de localização** — "Onde estou?" é respondido pelos serviços de localização deste Mac quando a permissão de localização é concedida (Ajustes > Permissions), no idioma da pergunta.
- **Backups de arquivos** — Antes de sobrescrever um arquivo, o agente guarda uma cópia na pasta do próprio app; Ajustes > General > File Backups define quanto espaço podem usar.
- **OrbStack (`orbstack_control`)** — Contêineres, projetos Docker Compose e máquinas Linux. Executar contêineres ou comandos, dar a uma máquina Linux acesso a arquivos e excluir pedem confirmação.
- **Modelos MoE grandes para Macs de 96–512 GB** — Qwen3.5 397B-A17B e 122B-A10B (texto + imagens), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air e Nemotron 3 Super, com variantes de 6 e 8 bits. Só são instalados quando você os escolhe no Model Hub; a configuração inicial baixa no máximo 20 GB.
- **Chaves de pesquisa na web** — Serper e Brave têm seus próprios cartões no MCP Hub, com um botão Get API Key e um teste de chave ao vivo.
- **Licenciamento** — Uma licença funciona em um Mac (mova-a em Ajustes > Profile > Deactivate on This Mac…), cada tarefa verifica a licença e o app funciona offline por até 7 dias.

### Corrigido
- **Estabilidade da janela de conversa** — As conversas ficam separadas (uma tarefa em execução não aparece mais em outra conversa), as respostas aparecem uma vez e em ordem, e uma tarefa concluída não termina mais com o erro "planning loop".
- **Copiar e colar** — ⌘C, ⌘V, ⌘X, ⌘A e ⌘Z voltam a funcionar em todas as janelas; o menu Editar está de volta.
- **Audacity** — O Audacity 4 (sem suporte a scripts) não é mais aberto; você é direcionado ao Audacity 3.7.x ou ao `audio_processor`, e um comando que não foi executado não é mais relatado como concluído.
- **Confirmação de envio** — Mensagens do Apple Mail e do Lark agora pedem confirmação antes do envio, como todas as outras ferramentas de mensagem.
- **Cartões de aprovação** — Detalhes legíveis, exibidos uma única vez, com o serviço real (WhatsApp ou iMessage) e o destinatário; nenhum cartão para um serviço não conectado, e uma ação aprovada que falha não é mais pedida de novo nem relatada como "concluída".
- **Salvamento na memória** — Pedidos em turco "…hatırla" são realmente salvos, e o comportamento do próprio assistente não é mais registrado como sua preferência.
- **Duração das conexões** — O Instagram não expira mais após 60 dias, os tokens do Slack são renovados corretamente e o Stripe se conecta ao servidor hospedado pelo Stripe.
- **Servidores MCP no meio da tarefa** — O navegador e outros servidores MCP não são mais encerrados 15–30 segundos após iniciarem, no meio de uma tarefa.
- **Inicialização do motor e visão** — A primeira solicitação após a abertura espera o modelo em vez de falhar com "Engine not primed", e os modelos de visão Qwen3.5 não falham mais após a primeira resposta.
- **Velocidade** — As instruções fixas do agente ficam em cache entre tarefas: tarefas repetidas respondem cerca de duas vezes mais rápido e as etapas seguintes de uma tarefa de várias etapas levam segundos.
- **Reforço de segurança** — O texto que o agente coloca em comandos AppleScript, JavaScript, Python ou shell é escapado para que nunca seja executado como código. Escrever no GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres ou Kit, excluir uma pasta e clicar em sites sociais durante um plano de várias etapas pedem aprovação; IDs do X e do LinkedIn são verificados, uma publicação não pode mais anexar um arquivo local ou um endereço da rede local, e os servidores MCP rodam em versões fixas.
- **API local** — As solicitações precisam do token que o app grava ao iniciar (a linha de comando `pheron` o lê), e uma aprovação enviada pela API local não é aceita.
- **Privacidade** — Os registros de login não contêm mais tokens nem endereços de e-mail, e a telemetria usa um ID de instalação aleatório.
- **Confiabilidade** — Um pedido de permissão de pasta pendente não congela mais o app, as automações não perdem mais execuções, e o Audacity recusa um arquivo de entrada ausente e verifica se a exportação realmente existe.
- **Relatórios e arquivos** — Pedir para gravar um arquivo como "rapor.md" não inicia mais um relatório de pesquisa na web, e um relatório pedido "na Mesa" é salvo lá.

## [1.0.7] - 2026-09-19

### Adicionado
- **Integração com Xcode/Simulator** — Conecta-se ao servidor MCP oficial da Apple, embutido no Xcode: compile/teste/leia/escreva um projeto Xcode ou Swift Package, e controle um Simulator real (tocar/digitar/deslizar, botões físicos) de ponta a ponta — sem dependência de terceiros.
- **Integração com TikTok** — Conexão do tipo "traga seu próprio app" (Ajustes > Conexões > TikTok): publique um vídeo ou carrossel de fotos diretamente, ou envie como rascunho para sua própria caixa de entrada do TikTok. Também lê seu perfil/info de criador, lista de vídeos e status de processamento.
- **X (Twitter) — Favoritos, seguir, silenciar, bloquear, listas e mensagens diretas** — Além de publicar/excluir/curtir/retweetar, agora inclui favoritar, seguir/deixar de seguir, silenciar/bloquear, ocultar respostas, citar postagens, enquetes, gerenciar suas próprias Listas e enviar/ler Mensagens Diretas.
- **LinkedIn — Republicar, artigos, múltiplas imagens, enquetes e documentos** — Reposte a publicação de outra pessoa, compartilhe um link com título/descrição, publique até 20 imagens, crie uma enquete, anexe um documento (PDF/PPT/DOC), adicione um botão de chamada para ação, e edite o texto de uma publicação já publicada.
- **Facebook — Gerenciamento de página e álbuns de fotos** — Atualize o perfil da sua página, crie e envie fotos para álbuns, além de insights por publicação e detalhamento completo de reações.
- **Instagram — Moderação de comentários** — Oculte/mostre um comentário em sua própria publicação sem excluí-lo, além de ler seu próprio perfil e mídia recente.
- **Arquivo de conversas** (Ajustes > Dados e privacidade) — Busca opcional, no dispositivo, em suas conversas anteriores de iMessage/SMS, WhatsApp e Mail. Nada é enviado à nuvem; o texto bruto das mensagens nunca é armazenado, apenas resumos por tópico, criptografados em repouso.
- **Jira, Slack, Notion e Zapier — agora totalmente testados ao vivo e funcionando**, cada um com um fluxo de conexão mais simples ou confiável.
- **Hooks** — Execute automaticamente uma tarefa de acompanhamento sempre que uma chamada de ferramenta específica for bem-sucedida.

### Corrigido
- **Datas de vencimento de lembretes** — Um lembrete criado com data/hora podia ser salvo silenciosamente sem data de vencimento; corrigido.
- **Expiração de tokens do Instagram e Facebook** — Ambas as conexões podiam parar de funcionar silenciosamente cerca de uma hora após conectar, pois o token de curta duração nunca era trocado pelo real de ~60 dias; corrigido — reconecte uma vez para aplicar.
- **Confiabilidade do OAuth do TikTok** — Três causas distintas de um erro genérico de "scope"/"malformed request", todas corrigidas.
- **Conexão com o Notion** — Três problemas distintos tornavam a conexão com o Notion totalmente impossível (servidor OAuth errado, registro manual em vez de automático, codificação de solicitação errada); corrigido — conectar agora é um único clique em "Conectar via OAuth".
- **Roteamento incorreto de estatísticas de redes sociais** — Perguntar pelas estatísticas de "desempenho" de uma página do Facebook ou Instagram podia ser respondido com a telemetria de CPU/RAM do próprio Mac; corrigido.
- **Desambiguação de ferramentas do X** — As cinco ferramentas do X podiam se confundir entre si em uma única solicitação; agora cada solicitação é resolvida para a ferramenta que realmente corresponde.
- **Recuperação de conversas e habilidades** — Perguntas como "o que conversei com X" podiam ser respondidas pela imaginação do modelo em vez dos seus dados reais; corrigido.
- **Instabilidade na disponibilidade de conexões** — Uma integração conectada podia desaparecer brevemente sob alta carga do sistema mesmo já confirmada como funcional; um resultado confirmado agora é confiado por muito mais tempo.
- **Confiabilidade da busca na web** — A busca agora é uma cadeia de fallback de 5 níveis (Serper → Brave → DuckDuckGo → Google → Safari) que realmente passa para o próximo nível quando um falha, em vez de parar totalmente; uma consulta ambígua de uma palavra (ex. "Swift 6") agora é desambiguada automaticamente; e o nível de fallback do Safari não toca nem fecha mais nenhuma das suas próprias janelas do Safari já abertas.
- **Tempo limite em análises de áudio longas** — Uma análise `music_dna` muito longa em um arquivo grande podia ser interrompida no meio do caminho por um limite de segurança que não verificava se ainda estava progredindo; corrigido.
- **Confiabilidade do Jira** — Corrigido um loop infinito de novas tentativas em algumas solicitações, e uma mudança de status concluída com sucesso que ainda podia ser relatada como "falhou".
- **Loop de novas tentativas do Sentry** — Corrigido ficar travado em um loop infinito quando o Sentry ainda não estava conectado — agora isso é informado apenas uma vez.
- **Consistência no roteamento de integrações** — Solicitações mencionando Jira, Sentry, Linear, Slack ou Postgres agora são roteadas de forma consistente.
- **Suposição incorreta de nome de ação** — Jira, Linear e Slack podiam cada um adivinhar, na primeira tentativa, um nome de ação plausível mas inexistente; cada um agora usa a ação real e confirmada para operações comuns.
- **Falso positivo de citação fabricada** — Um link real corretamente citado ainda podia ser rejeitado como fonte fabricada devido a uma quebra de linha incorporada que corrompia a comparação; corrigido.
- **Falha de inicialização do Postgres** — Corrigida uma incompatibilidade de dependência de um pacote upstream que podia impedir totalmente uma conexão Postgres de iniciar.
- **Padrão de analytics** — As análises de uso anônimas agora realmente vêm desativadas por padrão, correspondendo ao que Ajustes > Privacidade sempre disse.
- **Serviço em segundo plano do Xcode** — O app podia lançar silenciosamente o próprio serviço de ferramentas de desenvolvedor em segundo plano do Xcode a cada inicialização (visível como um ícone de martelo aparecendo por conta própria na barra de menu), mesmo sem nunca tocar na automação do Xcode; agora só inicia no momento em que é realmente solicitado.
- **Vazamento de recursos (rastreamento de energia e cache KV)** — O rastreamento de uso de energia e o cache KV do modelo local podiam não ser liberados/limpos se uma tarefa terminasse com erro no meio do caminho, em vez de apenas em uma conclusão limpa; corrigido nos três pontos afetados usando o novo suporte a `defer` assíncrono do Swift 6.4.

## [1.0.6] - 2026-08-01

### Adicionado
- **Integração com Lark Suite** — Conecta o servidor MCP oficial do Lark/Feishu para mensagens, chats, calendário, Base, documentos e tarefas por meio de uma conexão do tipo "traga seu próprio app".
- **Integração com LemonSqueezy** — Ponte REST direta para gerenciar pedidos, clientes, assinaturas, descontos e chaves de licença.
- **Integração com Kit (ConvertKit)** — Ponte REST direta para gerenciar assinantes, transmissões, sequências e tags.
- **Suporte a desconexão no MCP Hub** — Cada serviço conectado agora tem uma forma de um clique para limpar suas credenciais e se desconectar.
- **Integração com Audacity** — Controle uma instância em execução do Audacity diretamente por meio de seu próprio protocolo de script para edição de áudio e efeitos.
- **Notas, Lembretes da Apple e exportação para Office** — Suporte nativo a Notas/Lembretes, exportação real para Excel/PowerPoint/Word a partir de Numbers/Keynote/Pages, e remoção de fundo no dispositivo.

### Corrigido
- **Confiabilidade de busca na web e citações** — Corrigido um conjunto de problemas em respostas de pesquisa, incluindo resultados de busca perdidos, rejeições falsas de "resposta incompleta" e citações marcadas incorretamente.
- **Descoberta de novas ferramentas** — Notas, Lembretes, remoção de fundo e as ferramentas de documentos do Office agora são corretamente acessíveis em solicitações simples.
- **Conclusão de tarefas em várias etapas** — Corrigidos casos em que o agente podia descrever uma próxima etapa sem executá-la, ou marcar um relatório como concluído sem tê-lo escrito.
- **Confiabilidade de memória e lembrança** — Solicitações do tipo "lembre-se disso" agora são salvas de forma confiável em vez de silenciosamente não fazer nada.
- **Lógica de nova tentativa de ferramenta mais segura** — Uma ferramenta desativada após falhas repetidas agora se recupera automaticamente, e restrições permanentes são reportadas imediatamente em vez de tentadas novamente.
- **Precisão de datas do calendário** — Corrigido um bug em que eventos podiam ser salvos silenciosamente com uma data incorreta.
- **Correções de integração com Stripe e Git** — Corrigido o conjunto de ações do Stripe após uma mudança anterior e estabilizada a integração com Git MCP.
- **Segurança em operações de arquivos e pastas** — Corrigidos casos extremos em verificações de permissão de caminho e comportamento de mover/copiar pastas.
- **Confiabilidade geral** — Pequenas correções na entrega de telemetria, automação do navegador, orçamentos de tempo limite e detecção de carga do sistema.

## [1.0.5] - 2026-07-24

### Corrigido
- **Segurança na citação de fontes** — Corrigido um problema em que o agente podia citar URLs de origem, datas ou números de versão inexistentes, movendo as verificações de segurança de citação para o caminho de execução ativo.
- **Execução de solicitações compostas** — Corrigido um problema em que solicitações compostas de várias partes (ex.: pedir telemetria e versão do sistema operacional juntas) podiam retornar apenas metade da resposta, forçando as chamadas de ferramenta ausentes.
- **Segurança no redirecionamento de saída do shell** — Impedido que redirecionamentos simples de shell para um único arquivo (`command > file`) contornassem a proteção binária e as verificações de segurança de escrita.
- **Detecção de bots e filtragem de CAPTCHA** — A busca na web agora detecta e filtra páginas de CAPTCHA/desafio de bot dos mecanismos de busca para evitar que o raciocínio seja afetado pelo texto do desafio.
- **Estabilização de JS na busca do Google** — Melhorada a obtenção de resultados de busca do Google aguardando a conclusão da renderização de JavaScript do lado do cliente.
- **Resiliência do fallback do Safari** — Abre genuinamente abas visíveis do Safari para o fallback de busca, com orientação clara de permissão quando necessário.
- **Concorrência biométrica e do Keychain** — Corrigido o tratamento de tempo limite do Touch ID e desbloqueadas as leituras de Keychain em segundo plano que bloqueavam as verificações de disponibilidade de ferramentas.
- **Limites de nova tentativa do daemon** — Impedido que conexões de daemon em segundo plano com falha tentassem novamente indefinidamente.

### Adicionado
- **Pesquisa de fontes confiáveis** — O agente agora prioriza dados oficiais do projeto, especificações estruturadas e documentação direta em vez de trechos de busca de terceiros.
- **Conjuntos de ferramentas do GitHub expandidos** — Adicionado acesso a GitHub Actions, segurança de código, Dependabot, discussões, avisos, gists, projetos, etiquetas e notificações.

## [1.0.4] - 2026-07-06

### Adicionado
- **Pontes de ferramentas MCP** — O Pheron Agent agora se integra com servidores externos de Model Context Protocol (MCP), incluindo Git, automação de navegador Playwright, busca na web Perplexity, Stripe, GitHub, Notion, Unreal Engine e Zapier.
- **MCP Hub e Conexões** — Adicionado um assistente dedicado em grade de cartões em Configurações > Conexões para configurar, salvar e testar facilmente credenciais de conexões com ferramentas externas.
- **Recomendações sensíveis ao contexto** — O agente agora sugere conectar integrações ausentes em Configurações > Conexões quando uma tarefa requer uma ferramenta protegida por credenciais.
- **Raciocínio unificado de tela e acessibilidade** — Encadeadas descrições de captura de tela, OCR e análise da árvore de acessibilidade (AX) para ações mais coerentes e confiáveis relacionadas a navegador/tela.
- **Perfil de usuário local** — Preferências descobertas pelo agente e informações de identidade do usuário agora são salvas em um perfil Markdown legível (`UserProfile.md`).
- **Redesenho da aba de desempenho** — Combinadas as abas Saúde e Análise em Configurações em uma única aba com gráficos de tendência em tempo real de uso de CPU, memória e velocidade.
- **Suporte à telemetria de disco** — Os relatórios de telemetria agora incluem o espaço livre do volume de inicialização além das estatísticas de CPU e memória.

### Corrigido
- **Contexto de conversa em múltiplos turnos** — Corrigida a perda de contexto entre turnos consecutivos no mesmo fio de conversa, garantindo que o agente lembre o contexto imediato.
- **Limites de contexto do modelo** — Corrigidos problemas de escalonamento do orçamento de contexto do modelo local que restringiam artificialmente as janelas de tokens utilizáveis em sistemas com mais RAM.
- **Correções de loop de memória** — Resolvido um gatilho de loop de chamada de ferramenta ao buscar detalhes de lembrança do usuário (ex.: "você lembra meu nome?").
- **Estabilidade do Keychain e autenticação** — Corrigidos os retornos de fluxo OAuth para Notion/Zapier e restauradas entradas de Keychain excluídas durante execuções de teste locais.
- **Desempenho na troca de tarefas** — Processos em segundo plano e execuções de comandos são interrompidos imediatamente no tempo limite ou cancelamento de tarefa, para evitar vazamentos de CPU.
- **Roteamento de preposições de comando em turco** — Corrigido um bug de roteamento incorreto em que comandos em turco contendo "üzerinden" (via) eram enviados incorretamente para o caminho de matemática/cálculo.

## [1.0.3] - 2026-06-19

### Adicionado
- **Memória pessoal e lembrança** — o agente agora lembra e apresenta de forma confiável fatos que você compartilhou explicitamente (histórico, currículo, preferências) quando você pergunta sobre eles; fechada uma lacuna profunda de recuperação em que fatos salvos podiam se tornar efetivamente impossíveis de buscar
- **Comandos de arquivo/pasta multilíngues** — solicitações do tipo "organize esta pasta" agora são reconhecidas em 13 idiomas (adicionados ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR além de TR/EN), não apenas turco/inglês
- **Ações de relatório do MusicDNA** — os resultados da análise agora incluem botões "Abrir relatório" e "Mostrar no Finder" para ir diretamente aos arquivos `.dna.md` / `.report.plist` gerados
- **Telemetria — integração com Supabase:** todos os eventos de telemetria agora fluem por `telemetry_events` com solicitações autenticadas, lógica de nova tentativa e descarga síncrona ao sair
- **Rastreamento de energia — baseado em IOKit:** medições reais de joules de CPU+GPU+ANE via `powermetrics`, exibidas ao vivo no indicador de esforço da barra de menus
- **Análise ativada por padrão:** a análise agora é habilitada por padrão quando nenhuma preferência explícita é definida

### Corrigido
- **Perda de contexto após uma pergunta de esclarecimento** — responder à pergunta de acompanhamento do agente (ex.: "qual formato de data?") antes podia desviar a conversa para resultados não relacionados (uma correspondência parcial equivocada de "ram" desviava essas respostas); o agente agora permanece na tarefa original após você responder
- **Respostas de lembrança pessoal mais rápidas** — eliminado um turno de raciocínio desperdiçado quando o agente busca algo que você disse a ele anteriormente
- Reprodução do Apple Music e controle de volume: a confirmação agora reflete o estado real do reprodutor, corrigindo falhas silenciosas quando o Music ainda não estava em execução
- Telemetria: métricas de RAM/inferência e autenticação não reportam mais valores obsoletos ou zerados; lotes de análise com falha não falham mais silenciosamente
- Compilações de depuração agora são assinadas com a equipe de desenvolvimento correta, corrigindo direitos (entitlements) ausentes

## [1.0.2] - 2026-06-03

### Adicionado
- **Processamento de tarefas em segundo plano** — inicie uma nova conversa enquanto uma tarefa ainda está em execução; a conversa antiga permanece na barra lateral com um indicador ⟳ e continua em segundo plano
- **Interrupção de tarefa** — O botão Parar (e a tecla Esc) cancela uma tarefa em execução no meio da execução
- **Model Hub** — catálogo completo de modelos: mais de 30 modelos MLX locais (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek) em uma grade de 3 colunas; exibição adaptável ao hardware
- Suporte a **VLM (Visão)** expandido: adicionado Qwen2.5-VL 7B para sistemas com 48 GB ou mais
- Seção de documentação **Ajuda → Catálogo de modelos** com listas completas de arquivos e requisitos de RAM
- **Link direto de licença** — esquema de URL `pheron://activate?key=...` para ativação em um clique
- Qwen3 Dense: 0,6B · 1,7B · 4B · 8B · 14B · 32B
- Qwen3 MoE: 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 GB)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 GB)
- VLM: Qwen2.5-VL 7B (48 GB+)

### Alterado
- Os títulos de sessão agora usam a primeira mensagem em vez do nome do modelo
- A seção VLM do Model Hub é exibida separadamente
- A aba Configurações → IA agora contém a seção de Configuração
- Melhorias de confiabilidade no WebSearchTool

### Corrigido
- A janela de ativação de licença agora é recriada corretamente quando aberta com uma chave pré-preenchida

## [1.0.1] - 2026-06-01

### Alterado
- RAM mínima atualizada para 16 GB em toda a documentação e no Info.plist

### Corrigido
- Exibição do Apple ID de retransmissão privada no painel de perfil (mostra "Conta Apple" + logotipo da Apple)
- Redimensionamento da janela de Configurações para as abas Perfil e Análise
- Item de Política de Reembolso ausente no menu Ajuda
- Caminho do pacote de Ajuda no aplicativo (documentos não carregavam)
- Caminhos de navegação da interface de documentação corrigidos em todo o sistema

## [1.0.0] - 2026-06-01
Lançamento público

### Adicionado
- Entrar com Apple usando autenticação Supabase
- Ativação de licença via Lemon Squeezy

### Corrigido
- A janela de Configurações agora se redimensiona automaticamente conforme o conteúdo da aba
- Correção do dimensionamento da janela da aba Análise (carregamento assíncrono de dados)
- Correção do dimensionamento da janela do painel de perfil
