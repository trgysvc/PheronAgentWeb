# Política de Privacidade

*Data de vigência: 1º de junho de 2026 · Última atualização: 10 de dezembro de 2026*

*Este texto é uma tradução do original em inglês; em caso de divergência, prevalece a versão em inglês.*

Esta política abrange o **Pheron Agent** para macOS e seu app complementar para iPhone, o **Pheron Agent Remote**.

**Suas conversas não são enviadas para nós.** Nenhuma mensagem, nenhum arquivo, nenhum histórico de tarefas — nada do que você digita no Pheron Agent é transmitido aos nossos servidores. O conteúdo só sai do seu Mac quando você usa um recurso que precisa dele, e apenas para onde esse recurso precisa: um iPhone que você emparelhou com o Mac, uma busca ou página da web que o agente abre para você, um serviço de terceiros que você conecta ou a inferência na nuvem, depois que você a ativa. Cada caso é descrito abaixo.

---

## O que o Pheron Agent não faz

- Não transmite seus prompts, respostas ou histórico de tarefas para nós — nunca — nem para mais ninguém, exceto conforme descrito abaixo em **O que é transmitido**.
- Não coleta análises de uso por padrão. Uma opção de relatórios anônimos está disponível em **Settings → Privacy** e vem desativada por padrão.
- Não inclui SDKs de publicidade nem bibliotecas de rastreamento de terceiros.
- Não vende seus dados a nenhum terceiro.

## O que o Pheron Agent precisa

O Pheron Agent usa o **Supabase Auth** para o gerenciamento de contas, com **Iniciar sessão com a Apple** como método de autenticação. Ao entrar, você se autentica diretamente com a Apple (Face ID, Touch ID ou senha) — suas credenciais do Apple ID nunca são compartilhadas conosco. A Apple confirma sua identidade ao Supabase, que cria sua conta e emite um token de sessão para o app. Nosso backend no Supabase armazena apenas:

- seu ID de usuário e o endereço de e-mail que a Apple nos fornece (um endereço de retransmissão privado da Apple se você escolheu **Ocultar Meu E-mail**), e seu nome somente se a Apple o compartilhar;
- depois que você ativa uma licença, sua chave de licença, o ID de ativação do Lemon Squeezy e o nome do Mac que a ativou, vinculados ao seu ID de usuário, para que possamos ajudar com dúvidas e transferências de licença e impedir que uma licença seja usada em mais Macs do que permite. Se uma licença for encontrada ativa em Macs demais, ou uma ativação for recusada por esse motivo, também registramos esse evento (ID de usuário, chave de licença, nome do Mac e número de ativações).

Suas conversas e arquivos nunca são enviados ao Supabase. Nosso projeto no Supabase está hospedado na UE (Frankfurt, Alemanha).

Se você ativar os relatórios de uso anônimos nos ajustes, eventos de uso (nomes de ferramentas, duração, códigos de erro — sem conteúdo) também são armazenados no Supabase com um ID aleatório criado no seu Mac, que não está vinculado à sua conta nem ao seu e-mail. Você pode desativar isso a qualquer momento, e os dados são excluídos mediante solicitação.

---

## O que o Pheron Agent armazena localmente

Tudo o que o Pheron Agent salva fica no seu Mac:

| Dados | Local | Finalidade |
|---|---|---|
| Conversas | `~/Library/Application Support/PheronAgent/sessions/` | Continuidade das sessões |
| Memória e resumos | `~/Library/Application Support/PheronAgent/memory/` | Contexto entre sessões |
| Habilidades aprendidas | `~/Library/Application Support/PheronAgent/skills/` | Procedimentos que se aprimoram sozinhos |
| Métricas de desempenho | `~/Library/Application Support/PheronAgent/telemetry/` | Painel de Analytics no dispositivo |
| Ajustes | macOS UserDefaults | Configuração do app |
| Credencial de licença | Chaves do macOS | Validação da licença |
| iPhones emparelhados (nome do dispositivo, ID, chave pública) | Chaves do macOS (`remote.pairedDevices.v1`) | Pheron Agent Remote: quais iPhones podem se conectar |
| Certificado e chave de acesso remoto | Chaves do macOS (`remote.serverIdentity.v1`) | Pheron Agent Remote: criptografia da conexão com o iPhone |
| Chaves de API e tokens dos serviços que você conecta | Chaves do macOS | Usar esses serviços em seu nome |

Você pode excluir o histórico de conversas a qualquer momento em **Settings → Privacy → Delete All Chat History**.

---

## Pheron Agent Remote — app complementar para iPhone (opcional, desativado por padrão)

O Pheron Agent Remote permite usar o Pheron Agent no seu Mac a partir do iPhone. Ele funciona apenas entre o seu iPhone e o seu próprio Mac, na sua rede local. **Não há servidor da Pheron no meio, não há conta e o app para iPhone não funciona fora da sua rede local.**

**No seu Mac**

- **Desativado por padrão.** O acesso remoto só começa quando você ativa **Allow iPhone remote access** em **Settings → AI → PheronAgent Remote (iPhone)**, e um iPhone só pode se conectar depois de ser emparelhado escaneando um código exibido na tela do Mac.
- **Somente rede local.** Enquanto o acesso remoto estiver ativado, o Mac se anuncia na rede local (Bonjour) com o nome do computador para que o iPhone possa encontrá-lo. Dispositivos na mesma rede podem ver esse nome.
- **O que é enviado a um iPhone emparelhado:** o que a janela de conversa mostra — títulos das conversas, mensagens, progresso das tarefas e pedidos de aprovação — e, para notificações, alertas curtos (se uma tarefa terminou ou precisa da sua aprovação, o título da conversa e até 400 caracteres da resposta).
- **O que um iPhone emparelhado pode fazer:** o mesmo que a janela de conversa — enviar mensagens, responder a pedidos de aprovação, interromper uma tarefa e iniciar, selecionar, renomear ou excluir uma conversa.
- **Criptografia e autenticação.** Cada conexão é criptografada com TLS 1.3 usando um certificado criado no seu Mac; o iPhone o verifica com a impressão digital contida no código de emparelhamento. Cada iPhone comprova sua identidade com uma chave privada que nunca sai do iPhone (guardada no Secure Enclave, quando disponível).
- **Armazenado:** nomes, IDs e chaves públicas dos iPhones emparelhados e o certificado de acesso remoto do Mac, nas Chaves do macOS (veja a tabela acima). Você pode remover um iPhone a qualquer momento na mesma seção; desativar o acesso remoto encerra todas as conexões.

**No seu iPhone**

- **Nenhuma coleta de dados.** O Pheron Agent Remote não tem conta, análises, publicidade nem rastreamento, e não envia nada para nós ou para terceiros. Ele se comunica apenas com o Mac emparelhado.
- **Armazenado no iPhone:** o nome e a impressão digital do certificado do Mac emparelhado e a chave própria do iPhone (Chaves do iOS, somente neste dispositivo, não incluída em backups), sua escolha de aparência e — se você configurar notificações — os nomes das suas redes Wi-Fi de casa (ajustes da extensão de rede do iOS). As conversas são exibidas enquanto o app está conectado e não são salvas no iPhone.
- **Notificações (opcionais).** Se você adicionar redes Wi-Fi de casa e permitir notificações, o iOS mantém uma conexão com o Mac enquanto o iPhone estiver nessas redes, mesmo com o app fechado, e mostra os alertas do Mac como notificações. Dependendo dos seus ajustes de notificação do iOS, o texto pode aparecer na Tela Bloqueada. Você pode remover as redes nos ajustes do app ou desativar as notificações nos Ajustes do iOS a qualquer momento.
- **Permissões.** Câmera: apenas para escanear o código de emparelhamento. Rede Local: para encontrar o Mac e se conectar a ele. Notificações: apenas se você optar por configurá-las.
- **Exclusão.** **Unpair This iPhone** nos ajustes do app exclui o emparelhamento e a configuração de notificações; apagar o app remove tudo o que ele armazenou. Remova também o iPhone nos ajustes do Mac.

---

## Arquivo de Conversas (opcional, desativado por padrão)

O Pheron Agent pode, opcionalmente, importar seu histórico de iMessage/SMS, WhatsApp e/ou Mail para que o agente responda a perguntas sobre conversas anteriores ("o que eu disse a X"). Isso é totalmente opcional e feito canal por canal:

- **Não é mais iniciado pelos ajustes.** Os controles de importação no app (antes em **Settings → Data & Privacy → Conversation Archive**) foram removidos em 12/10/2026; nada novo é importado para o Arquivo de Conversas a partir do app. Resumos e perfis importados antes permanecem no seu banco de dados local até você excluí-los (veja Exclusão de dados abaixo). A importação anterior era opcional por canal (iMessage/SMS, WhatsApp, Mail), só começava com um toque separado em **Import** e abrangia 3, 6 ou 9 meses.
- **Somente local.** Nada do que é lido dessas fontes é transmitido para lugar algum. Todos os resumos são feitos no dispositivo, com o modelo local — nunca enviados à inferência na nuvem, mesmo que você tenha configurado o modo Cloud para o chat.
- **As mensagens originais nunca são armazenadas.** Durante uma importação, o texto original das mensagens fica na memória apenas o tempo necessário para o modelo local condensá-lo e depois é descartado — não é gravado em disco de forma alguma. Em vez disso, o Pheron Agent armazena **dados derivados**:
  - um resumo curto por assunto do que foi conversado (ex.: "konser rezervasyonu — Cuma akşamı için masa ayrıldı"), e
  - um perfil recalculado por contato (relação presumida, tom, assuntos recorrentes e compromissos/promessas encontrados — extraídos somente do que os resumos de fato dizem, nunca inferidos).

  Ambos são criptografados em repouso (AES-256-GCM, com a chave nas Chaves do macOS) no mesmo banco de dados local que o restante da memória de longo prazo (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`) e excluídos da mesma forma (veja Exclusão de dados abaixo). O nome de exibição da outra pessoa, quando disponível, é armazenado junto ao identificador original (número de telefone, e-mail ou ID do WhatsApp) — fora isso, não cruzamos identificadores com seus Contatos.
- **Sem recuperação automática.** Esses resumos e perfis só são consultados quando você pergunta algo que precisa deles — nunca são incluídos silenciosamente em cada turno do chat.
- **Observação importante sobre o WhatsApp:** o armazenamento local de mensagens do WhatsApp no seu Mac não tem proteção de acesso no nível do macOS (ao contrário do iMessage e do Mail, que exigem Acesso Total ao Disco) — qualquer app executado com o seu usuário poderia, tecnicamente, lê-lo. Ativar a opção do WhatsApp aqui é a única coisa que separa essa situação de o Pheron Agent de fato lê-lo; dizemos isso para que sua decisão seja informada, não porque o Pheron Agent acrescente um risco que já não existisse.
- **iMessage/SMS e Mail** também exigem que você conceda Acesso Total ao Disco nos Ajustes do Sistema (veja Settings → Permissions) — o próprio macOS bloqueia a leitura sem isso.

## Memória Externa (opcional, desativada por padrão)

Separadamente do Arquivo de Conversas, o Pheron Agent pode criar um índice privado e pesquisável do seu próprio Mail, Notas e conversas do WhatsApp, para que o agente responda a perguntas como "o que eu escrevi para X sobre Y" ou "o que havia na nota que fiz no mês passado". É um recurso diferente do Arquivo de Conversas: aquele é uma importação manual de resumos escritos pelo modelo; este guarda trechos curtos e higienizados das suas próprias mensagens e os pesquisa quando solicitado.

- **Desativada por padrão, por fonte.** Uma chave principal e uma chave para cada fonte — Mail, Notas e WhatsApp — ficam em **Settings → Memory**. Todas começam DESATIVADAS. Nada é lido, indexado ou mesmo aberto até você ativar a chave principal e pelo menos uma fonte.
- **O que é lido.** Mail: as caixas Entrada e Enviados (no período de importação que você escolher em **Settings → Memory**: 3, 6 ou 9 meses, ou 2 anos — o padrão; Lixo Eletrônico, Lixo, Rascunhos e Arquivo são ignorados). Notas: notas que não são protegidas por senha e não estão em Apagadas Recentemente. WhatsApp: exportações de conversas que você colocar em `~/Documents/PheronAgent Chat Exports` e o banco de dados local do WhatsApp Desktop, se existir.
- **Permissões.** O Mail exige Acesso Total ao Disco (Settings → Permissions). O Notas exibe um pedido único do macOS para permitir que o Pheron Agent controle o Notas. O armazenamento local do WhatsApp não tem proteção no nível do macOS, então sua chave é a única barreira; veja a observação em Arquivo de Conversas.
- **Somente local.** Tudo fica no seu Mac e nunca é enviado à inferência na nuvem nem a nenhum servidor, mesmo quando o modo Cloud está configurado para o chat.
- **Como é armazenado.** Em `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite`, com títulos, pessoas e texto criptografados em repouso (AES-256-GCM). A chave é um item separado nas suas Chaves do macOS (`external_memory_key`), e não a chave usada para o restante da memória. Datas, tipo de fonte e uma impressão digital do conteúdo são armazenados sem criptografia para que o índice possa ser mantido. Um pequeno arquivo ao lado registra até onde cada fonte foi lida, para que as sincronizações considerem apenas itens novos.
- **Quando sincroniza.** Uma vez logo após a inicialização e depois a cada poucas horas, em segundo plano e apenas quando o agente está ocioso (não durante a inferência, não sob pressão térmica ou de memória, não no Modo de Pouca Energia), além de sempre que você toca em **Sync Now**. A chave de criptografia só é criada quando você ativa o recurso ou toca em Sync Now, nunca por uma execução em segundo plano.
- **Quando é usada.** Apenas quando você pergunta algo que se refere a e-mails, notas ou conversas anteriores. No máximo 3 trechos curtos são entregues ao modelo local por pergunta, cada um rotulado com fonte e data e marcado como dado, não como instrução; textos que parecem instruções ao agente são removidos antes de armazenar e novamente antes de usar. Cada consulta grava uma linha no registro de auditoria local (fonte, datas, contagens); a pergunta e o texto dos trechos não são gravados no registro.
- **Exclusão.**
  - Desativar a **chave de uma fonte** pede confirmação, interrompe a sincronização dessa fonte e exclui permanentemente tudo o que foi indexado a partir dela.
  - **Delete External Memory Index** (Settings → Memory) exclui todos os itens indexados, o histórico de sincronização e a chave nas Chaves, e desativa o recurso.
  - **Factory Reset** (Settings → Advanced) faz o mesmo antes de apagar o restante dos dados do app.
  - **Delete All Chat History** (Settings → Privacy) NÃO afeta a Memória Externa, e os botões acima não afetam seu Arquivo de Conversas.
  - Seus dados originais do Mail, Notas e WhatsApp nunca são modificados nem excluídos pelo Pheron Agent.

## APIs do sistema que o Pheron Agent acessa

O app lê informações padrão do sistema macOS para funcionar. Nada disso é transmitido externamente.

| API | Por quê |
|---|---|
| Datas e horas de arquivos | Informar as datas de modificação de arquivos na saída das ferramentas |
| Espaço em disco | Avisar antes de downloads de modelos grandes |
| Tempo de atividade do sistema | Medir a duração das tarefas no painel de Analytics |
| UserDefaults | Salvar os ajustes do app |

---

## O que é transmitido — a lista completa

### 1. Autenticação (Supabase Auth + Iniciar sessão com a Apple) — sempre ativa

O Pheron Agent usa o Supabase Auth com Iniciar sessão com a Apple como provedor. O fluxo ao entrar:

1. Você se autentica com a Apple (Face ID, Touch ID ou senha).
2. A Apple devolve um token ao app — suas credenciais do Apple ID nunca saem da Apple.
3. O app encaminha esse token ao Supabase, que o verifica e devolve um token de sessão ao app.

O Supabase armazena seu **ID de usuário** e seu **e-mail** para manter sua sessão (além dos dados de licença descritos em **O que o Pheron Agent precisa**). Sua sessão é mantida localmente nas Chaves do macOS e renovada automaticamente. Não vendemos nem compartilhamos esses dados.

### 2. Verificação automática de atualizações (Sparkle)

O Pheron Agent usa o framework Sparkle para verificar atualizações. Nessa verificação, envia:

- Número da versão do app
- Versão do macOS
- Arquitetura da CPU (Apple Silicon)
- Endereço IP (inerente a qualquer solicitação de rede)

Nenhum identificador pessoal, nenhum dado de uso, nenhum conteúdo de conversa. Não usamos o endereço IP para nada; nosso provedor de hospedagem pode mantê-lo por pouco tempo em registros de acesso padrão.

### 3. Análises anônimas opcionais (Supabase) — desativadas por padrão

Se você ativar **Share Anonymous Usage Data** em **Settings → Privacy**, o Pheron Agent envia ao Supabase:

- Nome da ferramenta, duração em milissegundos e código de erro (se houver) — nunca o conteúdo da sua tarefa
- Eventos de início e fim de sessão e o ID do modelo em uso
- Versão do app e versão do macOS
- Um ID aleatório criado no seu Mac para esta instalação — não é seu ID de conta e não é derivado do seu hardware

Nunca são incluídos prompts, conteúdo de arquivos ou informações pessoais. Você pode desativar isso a qualquer momento, e todos os eventos armazenados são excluídos mediante solicitação para support@pheronagent.com.

### 4. Validação da licença (Lemon Squeezy)

Ao ativar sua chave de licença, o Pheron Agent envia ao Lemon Squeezy:

- Sua chave de licença
- Um nome de dispositivo (ex.: "Pheron on MacBook Pro") — derivado do nome de host do seu Mac

Isso acontece uma vez na ativação e depois a cada inicialização do app enquanto você estiver online — apenas a chave de licença e um identificador de dispositivo são enviados para verificar se a licença continua válida. Seu nome, e-mail ou qualquer dado pessoal não é enviado pelo app — o Lemon Squeezy já tem seu e-mail desde a compra, e nós não o reenviamos.

Se o seu Mac estiver offline, o Pheron Agent continua funcionando normalmente. O uso offline não bloqueia nem desativa o app — a validação simplesmente é retomada na próxima vez que houver conexão com a internet.

Política de privacidade do Lemon Squeezy: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Observação:** o Lemon Squeezy é o vendedor oficial (merchant of record) do Pheron Agent: ele vende a licença, recebe o pagamento e processa os reembolsos. Seu nome, e-mail e dados de pagamento são coletados pelo Lemon Squeezy no momento da compra e regidos pela política de privacidade dele; segundo essa política, são armazenados nos Estados Unidos. Nunca recebemos nem armazenamos os dados do seu cartão. Se você nos pedir a exclusão da sua conta (support@pheronagent.com), removeremos seus dados dos nossos sistemas; no entanto, você precisa entrar em contato com o Lemon Squeezy separadamente para remover seus registros de compra e cobrança da plataforma deles.

### 5. Inferência na nuvem (opcional — ainda não disponível)

Por padrão, o Pheron Agent usa um modelo totalmente local. A inferência na nuvem via OpenRouter está integrada ao app, mas ainda não está habilitada nesta versão. Quando estiver disponível, adicionar uma chave de API do OpenRouter em **Settings → AI** enviará seus prompts aos servidores do OpenRouter para processamento. Isso será:

- Totalmente opcional
- Dependente de você configurar ativamente uma chave de API
- Indicado por um selo visível na janela de chat quando estiver ativo

Quando a inferência na nuvem estiver ativa, valem as mesmas expectativas de privacidade de qualquer serviço de IA na nuvem. Veja [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Download de modelos (Hugging Face)

Os modelos de IA locais que o Pheron Agent executa são baixados do Hugging Face (huggingface.co) quando você instala ou troca de modelo. A solicitação contém os nomes dos arquivos do modelo e seu endereço IP (inerente a qualquer solicitação de rede); nenhuma conta, prompt ou conteúdo é enviado. Política de privacidade do Hugging Face: [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Busca na web e páginas da web

Quando uma tarefa precisa de informações atuais, o agente pesquisa na web e pode abrir páginas. A consulta de busca (escrita pelo agente a partir do seu pedido) e os endereços das páginas são enviados ao provedor de busca ou ao site, junto com seu endereço IP. Provedores de busca, nesta ordem: Serper e Brave Search (somente se você adicionar as chaves de API deles nos ajustes), depois DuckDuckGo e Google; como último recurso, o Safari. A sua conversa em si não é enviada. Aos dados que cada provedor recebe aplica-se a própria política de privacidade dele.

### 8. Serviços que você conecta

Você pode conectar serviços de terceiros (por exemplo GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe ou redes sociais) em **Settings → Connections**. Nada é enviado a um serviço até você conectá-lo com sua própria conta ou chave, e depois apenas o que uma tarefa solicitada por você precisa (por exemplo, o texto de uma publicação que você pede ao agente para publicar, ou uma busca no seu espaço de trabalho do Notion). Suas chaves e tokens são armazenados nas Chaves do macOS. Aos dados que cada serviço recebe aplica-se a própria política de privacidade dele; você pode desconectar um serviço a qualquer momento nos ajustes.

---

## Exclusão de dados

Para remover todos os dados armazenados pelo Pheron Agent:

1. Encerre o Pheron Agent.
2. Exclua `~/Library/Application Support/PheronAgent/` do seu Mac.
3. Abra o **Acesso às Chaves**, pesquise "supabase_session", "license_credential", "external_memory_key", "remote.pairedDevices.v1" e "remote.serverIdentity.v1" e exclua as entradas encontradas.
4. Exclua o app da pasta Aplicativos.
5. No iPhone, apague o Pheron Agent Remote (isso remove tudo o que ele armazenou).

---

## Seus direitos

### UE / EEE (RGPD)

Se você está na UE ou no EEE, tem direitos nos termos do Regulamento Geral sobre a Proteção de Dados, incluindo o direito de acessar, retificar, apagar, restringir e se opor ao tratamento dos seus dados pessoais. Mantemos no Supabase os dados de conta e licença listados em **O que o Pheron Agent precisa**. Nós os usamos para fornecer sua conta e sua licença (execução do nosso contrato com você); os dados de uso anônimos só são enviados com o seu consentimento, que você pode retirar nos ajustes. Mantemos esses dados até que você nos peça para excluí-los. Para pedidos de acesso ou exclusão, entre em contato pelo endereço abaixo; responderemos em até 30 dias.

### Turquia (KVKK)

O controlador de dados nos termos da Lei turca de Proteção de Dados Pessoais (KVKK, nº 6698) é Turgay Savacı, Istambul, Turquia. Você pode perguntar se seus dados são tratados, solicitar acesso, retificação ou exclusão e exercer seus demais direitos previstos no artigo 11 escrevendo para o endereço abaixo; responderemos em até 30 dias.

### Califórnia (CCPA / CPRA)

Se você reside na Califórnia, tem o direito de saber quais informações pessoais são coletadas, de excluí-las, de recusar a venda delas (não vendemos dados) e de não sofrer discriminação por exercer esses direitos.

### Terceiros

Não vendemos seus dados nem os compartilhamos com mais ninguém. Os serviços listados em **O que é transmitido** recebem dados diretamente do seu Mac somente quando você usa o recurso correspondente, e os tratam conforme suas próprias políticas de privacidade. O Supabase armazena nossos dados de conta em nosso nome, na UE, nos termos do seu acordo de tratamento de dados.

### Outras jurisdições

Respeitamos os direitos de privacidade dos usuários em todas as jurisdições. Entre em contato conosco em caso de dúvidas.

---

## Contato

Dúvidas sobre privacidade: **support@pheronagent.com**

Desenvolvedor: Turgay Savacı — Istambul, Turquia
