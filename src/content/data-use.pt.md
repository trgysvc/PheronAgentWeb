# Política de Uso de Dados

*Data de vigência: 1º de junho de 2026*

*Este texto é uma tradução do original em inglês; em caso de divergência, prevalece a versão em inglês.*

O Pheron Agent foi construído com uma **arquitetura soberana no dispositivo**. Esta política descreve como os dados são usados, armazenados e processados durante o uso do aplicativo.

---

## 1. Processamento no dispositivo e princípio de não transmissão

O Pheron Agent executa a inferência do modelo localmente usando o Apple Neural Engine e a GPU por meio do framework MLX da Apple.

- **Dados de inferência**: todos os prompts, conteúdos de arquivos, históricos de execução do terminal e registros do sistema são processados 100% no dispositivo. Nada é transmitido a servidores externos.
- **Preservação do contexto**: um sistema de memória em cinco camadas (identidade do usuário, notas diárias, uma base de conhecimento, histórico entre sessões e hábitos aprendidos) é armazenado exclusivamente no dispositivo — principalmente como arquivos Markdown, com um plist para o histórico de sessões e um banco de dados SQLite para os hábitos — em `~/Library/Application Support/PheronAgent/`.

---

## 2. Armazenamento de chaves de API e dados sensíveis

Para garantir a máxima segurança no macOS, todas as chaves de configuração sensíveis e credenciais ficam isoladas do armazenamento do aplicativo:

- **Armazenamento nas Chaves**: chaves de API dos serviços que você conecta (como GitHub ou Brave Search) são armazenadas nas Chaves seguras do macOS.
- **Plist de configuração**: ajustes não sensíveis e endpoints de API são salvos em um arquivo plist padrão (`vault.plist`), que faz referência aos itens das Chaves por identificadores únicos.
- **Sentinela de segurança**: o aplicativo não lê nem interpreta diretamente chaves secretas em texto simples a partir de arquivos de configuração.

---

## 3. Serviços remotos e integrações opcionais

As principais conexões de rede estão resumidas abaixo; a lista completa está na [Política de Privacidade](/privacy/pt), que prevalece se as duas divergirem.

1. **Autenticação**: o login no app usa Iniciar sessão com a Apple. Nosso backend (Supabase, hospedado na UE) armazena seu ID de usuário e seu e-mail para verificar o estado da sua conta e, depois que você ativa uma licença, sua chave de licença, o ID de ativação e o nome do Mac.
2. **Validação da licença**: o Lemon Squeezy valida a chave a cada inicialização do app enquanto você estiver online (offline, o app continua funcionando por até 7 dias após a última verificação bem-sucedida), verificando apenas a chave de licença e o nome de host do seu dispositivo. Seus registros de compra e cobrança são mantidos pelo Lemon Squeezy conforme a política de privacidade dele; para removê-los, entre em contato diretamente com o Lemon Squeezy, além de qualquer pedido de exclusão enviado a nós.
3. **Verificação de atualizações**: o framework Sparkle procura novas versões. Você pode desativar as atualizações automáticas nos ajustes.
4. **Inferência na nuvem (opcional)**: se você adicionar e configurar explicitamente provedores de API externos, o conteúdo dos prompts será enviado aos respectivos modelos de terceiros. Isso vem desativado por padrão e é claramente indicado.

---

## 4. Controle do usuário e portabilidade dos dados

Como todos os dados ficam no seu disco local, você mantém o controle total:

- **Exclusão manual**: você pode apagar instantaneamente todo o histórico de conversas, os scripts de habilidades aprendidas (`.skill.md`) e os bancos de dados de memória em **Settings → Privacy**.
- **Exclusão de dados**: desinstalar o app e remover a pasta `~/Library/Application Support/PheronAgent/` apaga completamente todos os dados do seu computador.

Para qualquer dúvida sobre o uso de dados, escreva para **support@pheronagent.com**.
