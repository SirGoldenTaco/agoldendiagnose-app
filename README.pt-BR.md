<!-- source-sha256: 575d51e198432bac89c2a6eefe728575a6f3b332187a4e2531f178fa2d7a11cc -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenDiagnose

Um aplicativo para Windows e Linux que monitora seus jogos, seu PC e sua conexão de internet, e reúne tudo sobre um crash ou queda em um único relatório que você pode ler.

É gratuito e de código aberto: o código neste repositório é exatamente o que é usado para compilar os downloads, então qualquer pessoa pode verificar o que ele faz antes de executá-lo.

> [!WARNING]
> **Usado da forma errada, isso pode alterar o comportamento do Windows ou da sua conexão de internet.** A maior parte apenas lê,
> mas os botões **⚡ … para mim** alteram as configurações do Windows (as configurações do adaptador de rede), e os dumps de crash podem ser
> ativados para um jogo. Cada correção de rede tem um **Desfazer**. Use uma correção de cada vez e pressione **Desfazer** se algo piorar.
> A aba **Configurações do Jogo** grava o arquivo de configurações de um jogo (ou sua chave de registro) apenas quando você pressiona **Salvar alterações**, um
> preset, ou **Todos … jogos** (que lista os jogos e pergunta primeiro), após manter uma cópia como estava: **Restaurar** o restaura.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

| Seus jogos | Um relatório de erro |
|---|---|
| [![A aba Jogos](screenshots/games.png)](screenshots/games.png) | [![Um relatório de erro: o que aconteceu, o que tentar, correções que você pode desfazer, a prova](screenshots/report.png)](screenshots/report.png) |
| **Todos os relatórios: histórico de erros, padrões, a lista** | **PC e internet (com "Monitore meu PC" e "Monitore minha internet" ativados)** |
| [![Todos os relatórios](screenshots/reports-all.png)](screenshots/reports-all.png) | [![A aba PC](screenshots/pc.png)](screenshots/pc.png) |
| **Configurações (tudo começa desativado)** | **Verificar atualizações** |
| [![A aba Configurações](screenshots/settings.png)](screenshots/settings.png) | [![A tela de atualização](screenshots/update.png)](screenshots/update.png) |
| **Configurações do jogo: onde cada jogo guarda suas configurações, e as configurações em si** | **Relatórios: um erro, e a lista de jogos ordenada por mais erros** |
| [![A aba Configurações do jogo](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Um relatório com a lista de jogos ordenada](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Escolha o jogo: Pesquisar Steam | Escolha o jogo: Pesquisar PCGamingWiki |
|---|---|
| [![Qual é este jogo? após Pesquisar Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Qual é este jogo? após Pesquisar PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Os jogos e os PCs nestas imagens são fictícios para o exemplo.

## O que ele faz

Quatro abas: **Jogos**, **Relatórios**, **Configurações do jogo** e **PC**, com **Configurações** ao lado de **Verificar atualizações** no topo.

- **Travamentos no jogo.** Você escolhe os jogos para monitorar. Quando um deles fecha sozinho, trava ou sai com um erro, o app coleta os arquivos de log e dumps de crash desse jogo e o que o sistema registrou naquele momento em um relatório, com a provável causa no topo. Os relatórios podem ser exportados como .zip para enviar a alguém que possa ajudar.
- **Monitor de PC e internet.** Processador, memória, placa de vídeo, drives e conexão, exibidos ao vivo. Quando algo dá errado (memória quase cheia, placa de vídeo muito quente, conexão caindo), é registrado com o horário.
- **Uma linha por programa.** As listas do que mais usa o processador e a memória somam todas as cópias de um programa e dizem quantas são (× 12). A memória é a parte própria de cada cópia, como no Gerenciador de Tarefas.
- **O que é este programa?** Clique em um programa dessas listas para ver o que o arquivo dele diz: o que é, quem o fez, a versão, a pasta e quem o assinou. Isso é lido no seu PC e não é enviado a lugar nenhum. Com uma IA configurada, **✨ Consultar** responde primeiro **Seguro**, **Não seguro** ou **Desconhecido**, com o motivo. A palavra da IA sozinha nunca torna um programa seguro: ele também precisa de uma assinatura válida ou de uma pasta em que só um administrador pode gravar.
- **Regras de firewall que sobraram** (Windows). O fim da aba PC lista os jogos e programas que não existem mais, mas ainda têm regras no firewall do Windows. Marque-os e use **Remover as marcadas**; o que foi removido fica guardado, e **Restaurar** grava as mesmas regras de novo. Nada do que ainda está no PC é tocado.
- **Verificação de saúde.** Uma olhada nas causas comuns de problemas: erros no log do sistema, espaço livre, drivers, memória.
- **Configurações do jogo** (Windows, sua própria aba). Um mapa de todos os lugares no PC onde os jogos guardam suas configurações (Documentos\My Games, Documentos, AppData, Saved Games, o registro sob `HKEY_CURRENT_USER\Software`, a pasta própria de cada jogo monitorado, as cópias na nuvem `userdata` do Steam), com o que foi encontrado em cada um. Escolha um jogo para ver seus arquivos de configurações como configurações simples com nomes amigáveis (Tela, Gráficos, Som, Controles), com opções para o modo de janela e controles deslizantes para qualidade, ou como o próprio arquivo. Nada é gravado até você pressionar **Salvar alterações**, e uma cópia do arquivo como estava é mantida primeiro (**Backups**, **Put back**). Um jogo que não está instalado mostra onde suas configurações estariam. Veja **O que ele toca no seu PC** para exatamente o que ele lê e grava.
- **Relatórios, lista de jogos ordenada do seu jeito:** A–Z, relatório mais recente, mais relatórios ou mais travamentos (lembrado neste PC).
- **Relatórios de crash ocupam pouco espaço.** Um dump de crash que um relatório anterior do mesmo jogo já contém não é copiado novamente (é lido onde está), e um dump grande (32 MB ou mais) é mantido apenas nos 2 relatórios mais recentes desse jogo (os mais antigos mantêm o que ele dizia). **Configurações → Espaço para relatórios de crash** (Sem limite no início; 1, 2, 5 ou 10 GB): acima disso, os dumps grandes de relatórios mais antigos vão primeiro, depois os relatórios mais antigos; o relatório mais recente de cada jogo é sempre mantido.
- **Padrões.** A aba Relatórios também analisa os relatórios juntos: o mesmo jogo falhando repetidamente, o mesmo arquivo de driver nos crashes de jogos diferentes, ou vários jogos falhando em minutos uns dos outros (o que aponta para o PC, não para os jogos).
- **Soluções da web.** Um relatório tem botões que pesquisam na web por aquele jogo e aquele erro.
- **Compartilhando um relatório.** Exporte-o como .zip; você pode escolher ter seu nome de usuário e o nome do seu PC substituídos por asteriscos em todos os arquivos do .zip primeiro (o relatório mantido no seu PC não é alterado).
- **Pedindo ajuda no Discord.** **Copiar para Discord** coloca uma versão curta do relatório na área de transferência (com seus nomes de usuário e PC ocultos), pronta para colar.
- **Histórico de crashes.** A aba Relatórios mostra quais jogos tiveram mais problemas recentemente, e para um jogo: quantos, nos últimos 7 e 30 dias, quanto tempo ele geralmente roda antes de falhar, os tipos de problema, e uma barra por semana para as últimas 12 semanas.
- **Correções que você pode desfazer** (Windows). Em um relatório, alterações que você pode tentar uma de cada vez, com uma pesquisa. Apenas para aquele jogo: otimizações de tela cheia desativadas, a placa de vídeo de alto desempenho, executar como administrador (dá ao jogo acesso total ao seu PC, o Windows pergunta a cada vez que inicia, e alguns jogos ou anti-cheats se recusam a executar assim), o jogo faz seu próprio escalonamento de alta DPI, Auto HDR desativado, otimizações para jogos em janela desativadas, modo de compatibilidade do Windows 8 ou Windows 7. Para todos os jogos: gravação em segundo plano da Xbox Game Bar desativada, suas capturas desativadas, o botão Xbox do controle não abrindo mais, Modo de Jogo desativado, taxa de atualização variável para jogos em janela desativada, e o plano de energia Alto desempenho do Windows. Nada muda até você pressionar **Ativar**; **Desfazer** devolve exatamente o que estava lá antes, e Resetar e Desinstalar na Zona de Perigo os desfazem todos primeiro. As correções que o app ativou são agrupadas no topo, com quantas há (uma pesquisa as abre; elas ficam abertas ou fechadas como você deixou). Cada correção que o app ativou mostra os relatórios de problema nos 7 dias antes dela e desde então, contados a partir dos seus próprios relatórios no seu PC, e as que ajudaram são listadas primeiro.
- **Iniciar um jogo em janela.** Para jogos construídos em Unity, Unreal Engine ou Source, um relatório mostra a opção de lançamento que inicia aquele jogo em janela ou sem bordas, para colar em seu lançador. O app identifica o motor pelos arquivos ao lado do jogo; ele não muda nada por conta própria.
- **Problemas conhecidos e patches para um jogo.** Em um relatório, um botão para cada site, solicitado apenas quando você pressiona: [PCGamingWiki](https://www.pcgamingwiki.com) (os títulos das seções de correção do jogo, cada um abrindo a wiki), Steam (as últimas notícias e notas de patch do jogo; uma dos 3 dias antes do problema é destacada), e no Linux [ProtonDB](https://www.protondb.com) e [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Abaixo deles, **Mais coisas para tentar**: a própria lista de correções do app, que **Verificar novas correções** atualiza desta página sem uma nova versão do app.
- **Não é o jogo certo? Escolha você mesmo.** O app nomeia um jogo pelos detalhes do arquivo do programa, o que pode ser o nome de outra edição. **Escolher o jogo…** em um jogo, ou **Não é o jogo certo?** em um relatório, define seu nome e, se você quiser, qual jogo é: **Pesquisar Steam** e **Pesquisar PCGamingWiki** (cada um apenas quando você pressiona) listam as correspondências para o nome que você digitou, ou você cola o link ou número do jogo no Steam. O nome é usado para os relatórios e pesquisas daquele jogo, o número do Steam para as notas de patch, e a página do PCGamingWiki para aquele botão em um relatório.
- **Correções rápidas em um relatório.** **Verificar os arquivos do jogo** pede ao lançador do jogo para verificar seus arquivos: o Steam verifica por conta própria, o Epic Games Launcher abre sua própria verificação, o GOG Galaxy abre a página do jogo, e para o Battle.net, o app EA, Ubisoft Connect e o app Xbox ele diz onde está a reparação; **Limpar caches de shader…** limpa os caches de shader dos drivers da placa de vídeo e o do Steam do jogo após mostrar seus tamanhos (eles são reconstruídos por conta própria).
- **Alterações de driver.** A aba Relatórios aponta quando os problemas começaram após a atualização do driver da placa de vídeo ou do sistema.
- **Quedas de internet investigadas.** Após uma queda, o app lê o nome, driver e configurações do cartão de rede e diz o que tentar. Um botão **… para mim** altera uma configuração do cartão para você (o Windows pergunta primeiro), e **Desfazer** devolve. O **relatório de queda** lista cada queda com seu horário e duração, pronto para enviar ao seu provedor.
- **O que você alterou.** Anote o que você alterou por conta própria (por exemplo "novo cabo Cat 6"), ao lado das alterações que o app fez para você, com as quedas por dia antes e depois de cada uma, para você ver se ajudou.
- **Explicar com IA (opcional).** Um relatório ou um problema pode ser explicado pela IA que você escolher em Configurações → IA, sempre com sua própria chave: Claude, OpenRouter (modelos gratuitos marcados, tamanho de contexto de cada modelo exibido, e a lista pode ser ordenada por maior contexto ou menor preço), qualquer serviço compatível com OpenAI, ou um modelo de IA local no seu PC. **Pergunte sobre isso** leva uma pergunta sobre um problema na aba PC. **Consultar** diz o que é um programa das listas de processador e memória, e se o uso dele é normal. **Explicar cada relatório por conta própria** explica um novo relatório de crash a primeira vez que você o abre. Todas essas estão desativadas até você configurá-las.
- **A IA começa desligada.** Configurações → **IA/Internet** → quem responde. Enquanto estiver em Desligado, nenhum botão ✨ aparece e nada é enviado a uma IA.
- **Listas longas ficam organizadas.** Toda lista que pode ficar longa tem uma caixa de pesquisa, e qualquer coisa que acumule pode ser dispensada, ocultada ou arquivada.
- **Link "Feito com" (desativado por padrão).** Uma caixa de seleção **Adicionar um link "Feito com"** fica ao lado de **Copiar o resumo** e **Copiar para Discord** em um relatório. Quando marcada, o texto copiado termina com uma linha em branco e `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nada mais é adicionado e nada é enviado; o app lembra sua escolha neste PC.
- **Atualizações que você escolhe.** **Verificar atualizações** fica no topo. O app nunca verifica por conta própria a menos que você ative **Configurações → Verificar atualizações quando o app abre** (desativado por padrão). Quando uma nova versão está disponível, o botão se torna **Atualizar para v…**. **Configurações → Atualizações** também tem **Forçar atualização**, que instala a versão mais recente novamente mesmo quando é a que você tem (útil quando uma atualização travou). **Configurações → Atualizações → Instalar imediatamente quando eu pressionar Verificar atualizações** (desativado por padrão): ativado, uma verificação que você inicia vai direto para a tela **Concordar e atualizar** para a versão encontrada; desativado, ele apenas mostra o que encontrou e espera por **Atualizar para v…**.
- **Seu visual.** Tema Escuro, Claro ou AMOLED, tamanho do texto, e minimizar ou fechar para a bandeja. O **movimento** (Completo, Calmo ou Desligado) fica desligado até você escolher.
- **Iniciar configuração.** A primeira vez que você abre (e uma vez após uma atualização), uma configuração curta percorre cada configuração, uma tela de cada vez, todas desativadas até você ativá-las. **Pular a configuração inicial** deixa tudo desativado; **Configurações → Configuração inicial → Executar a configuração inicial novamente** executa novamente.
- **Perguntar antes de sair** (desativado por padrão): o X e **Sair** perguntam primeiro. A pergunta tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa essa configuração novamente.
- **Configurações → Zona de Perigo** (dobrada até você abrir): **Resetar o app**, **Desinstalar**, e **Desinstalar e excluir suas configurações**. Cada botão precisa ser pressionado 3 vezes, então o app pergunta uma vez mais e mostra exatamente o que será excluído. Arquivos que você salvou com ele permanecem.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français (traduzido manualmente), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Os outros 13 foram traduzidos com um modelo de IA
local e depois verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O Início da configuração pergunta primeiro (Igual ao Windows, ou um idioma). **Configurações → Idioma** altera isso a qualquer momento: um menu que você pode
dobrar, com uma caixa de busca (pelo próprio nome do idioma, seu nome em inglês ou seu código). Todo o texto está no próprio aplicativo
(`web/lang/`): nada é traduzido online e nada é baixado. Relatórios de travamento, cópias e respostas de IA seguem o
idioma; registros do jogo e as próprias mensagens do Windows permanecem como estão.

## Baixar e executar

Tudo começa **desligado** em ambos os sistemas: todos os interruptores em **Configurações** estão desligados na primeira vez que você abre o aplicativo, incluindo a monitoração do seu PC, da sua internet e dos seus jogos, as notificações, iniciar com o Windows, manter ativo, as opções da bandeja, as opções de IA e **Verificar atualizações quando o aplicativo abrir**. (As poucas configurações que são valores, como quando a memória é considerada quase cheia, começam com um valor razoável, mas não fazem nada até você ativar a monitoração.) Abra **Configurações** e ative o que você quiser.

**Windows 10 e 11 (64 bits)**

1. Obtenha o **aGoldenDiagnose.exe** na [última versão](../../releases/latest).
2. Execute-o de qualquer pasta que você quiser (Downloads, Área de Trabalho, uma chave USB…). Não há nada para instalar, e você pode mover o
   .exe para outro lugar depois: ele continua funcionando.

Independentemente de onde o .exe estiver, tudo o que o aplicativo guarda fica em uma única pasta, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
suas configurações em `Settings` e seus relatórios em `Files` (a menos que você escolha outra pasta em Configurações). Não há nenhum
programa auxiliar: desde a 2.0, o aplicativo pede diretamente ao Windows (o `bin\agd-helper.exe` de uma versão anterior é excluído na primeira vez que a 2.0
ou posterior é iniciada). (O próprio aplicativo, como qualquer aplicativo de arquivo único construído com Electron, extrai seus próprios arquivos de programa para
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` cada vez que abre; nada seu é mantido lá.)

Atualizar de uma versão anterior move suas configurações uma única vez de `%APPDATA%\aGoldenDiagnose` para essa pasta (a pasta
antiga é excluída apenas depois que a cópia é verificada). Suas configurações e relatórios são mantidos. (Uma cópia da edição antiga da pasta,
1.78 a 1.118, se atualiza para o .exe único através do `aGoldenDiagnose-windows.zip` na página de lançamento; esse zip
contém o .exe e um arquivo placeholder inofensivo chamado `agd-helper.exe` (algumas palavras de texto, não um programa), e o .exe único limpa a pasta
antiga na primeira execução. Uma cópia que foi atualizada com a versão 1.119 a 1.146 ainda pode ter uma pasta `resources` ao lado
do .exe, contendo `app.asar` e `elevate.exe`: nada os usa, exclua essa pasta manualmente. Novos downloads nunca
precisam do zip.)

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza os aplicativos aGolden no Windows (ele coloca o aGoldenDiagnose.exe em `C:\Users\<you>\aGolden\aGoldenDiagnose`; suas configurações e relatórios são mantidos). Ele apenas mostra o que encontrou quando você pressiona **Verificar atualizações**, e não instala nada até você pressionar **Atualizar**.

O Windows pode exibir "O Windows protegeu seu PC" na primeira vez, porque o arquivo não possui assinatura paga. Selecione **Mais informações → Executar mesmo assim**.

**Como ele se comunica com o Windows (sem programa auxiliar).** Tudo o que o aGoldenDiagnose precisa do Windows é solicitado pelo próprio aplicativo, a partir do seu próprio código, por meio das funções do próprio Windows (as mesmas usadas pelo Gerenciador de Tarefas e pelo Visualizador de Eventos), com a pequena biblioteca de código aberto [koffi](https://koffi.dev) (licença MIT) que permite que o aplicativo as chame. Nenhum outro programa é gravado no disco ou executado para isso. Esse código é [`desktop/win-reader.js`](desktop/win-reader.js), um arquivo que você pode ler; ele é executado como uma segunda cópia do próprio exe do aplicativo, iniciado pelo aplicativo.

- **O que ele faz:** ele observa os jogos por fora, da mesma forma que o Gerenciador de Tarefas faz (se está em execução, quanto de processador,
  memória e placa de vídeo ele usa, se a janela dele está respondendo, como terminou), lê o log de eventos do Windows sobre uma falha,
  encontra e copia os arquivos de log e de falha do jogo para o relatório, lê as temperaturas e o estado da placa de rede para
  a aba do PC, lê o que **Verificar meu PC** examina (unidades, memória, Atualização do Windows, Segurança do Windows, o plano de energia,
  as configurações da placa de rede e suas entradas no log de eventos, e para jogos: se os runtimes do Microsoft Visual C++ e os arquivos mais antigos do DirectX estão instalados, as configurações de tempo limite do driver da placa de vídeo, agendamento de GPU, integridade da memória, Modo de Jogo e gravação em segundo plano da Barra de Jogos, lidos do registro, o código de parada no topo de cada despejo de tela azul em C:\Windows\Minidump quando o Windows permite que seja lido, e as datas de instalação de programas, drivers e atualizações do Windows dos últimos 60 dias, para mostrar o que mudou logo antes de as falhas começarem; Pergunte sobre isso (Claude) recebe apenas quantos, nunca os nomes. O relatório lista programas e atualizações instalados nos últimos 60 dias: verifique-o antes de compartilhá-lo.), e abre as próprias ferramentas do Windows (Gerenciador de Dispositivos e similares) quando você pressiona seus botões.
- **O que pode fazê-lo fazer qualquer coisa:** apenas aGoldenDiagnose. O aplicativo o inicia e conversa com ele através de seu próprio
  pipe privado (seu padrão de entrada); nenhum outro programa pode escrever nisso, e ele não abre nenhuma porta de rede, nenhum
  pipe nomeado e nenhum arquivo para receber ordens.
- **O que ele nunca faz:** ele não injeta nada nos jogos nem lê sua memória, não baixa nada e não envia nada para lugar nenhum. Os únicos programas que ele inicia são o `nvidia-smi` da própria NVIDIA (para a temperatura da placa de vídeo, se
  você tiver uma), as ferramentas do Windows quando você pressiona seus botões, o Windows PowerShell para os casos listados abaixo, e
  o próprio aGoldenDiagnose novamente se **Manter ativo** estiver ativado (e apenas um arquivo cujos próprios detalhes dizem que é aGoldenDiagnose).
- **Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver em execução como administrador e o Windows se recusar a fechá-la, uma janela pop-up informa isso e pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fechar aquela cópia; nada mais é executado. **Não** deixa tudo como está.
- **Onde o Windows PowerShell é usado** (o próprio do Windows, oculto, nunca em segundo plano por um temporizador): quando você pressiona
  **Verificar meu PC**, abre a página da placa de rede, ou um relatório verifica o que os jogos precisam (para ler os dados de gerenciamento do Windows:
  saúde das unidades, memória, atualizações do Windows, Segurança do Windows, as configurações da placa de rede); nas duas etapas que pedem
  direitos de administrador, somente após você pressioná-las (o Windows pergunta primeiro sempre): **Verificação profunda (como administrador)** e
  os botões **⚡ … para mim** da placa de rede (e seu **Desfazer**); e quando você liga ou desliga os despejos de falha do Windows para um
  jogo, o que grava a própria configuração do Windows através do `reg.exe` do Windows, como administrador (o Windows pergunta primeiro), com apenas um
  nome de jogo simples e uma pasta.

**Linux (64-bit)**

1. Obtenha o **aGoldenDiagnose.AppImage** na [última versão](../../releases/latest).
2. Torne-o executável e inicie-o: clique com o botão direito → Propriedades → "Permitir executar arquivo como programa", ou em um terminal `chmod +x aGoldenDiagnose.AppImage` e depois `./aGoldenDiagnose.AppImage`. Não há nada a instalar.

Se não iniciar, seu sistema pode estar sem o FUSE 2, usado pelos AppImages (no Ubuntu 22.04 e mais novos: `sudo apt install libfuse2`, ou `libfuse2t64` no 24.04). Ele nunca solicita direitos de administrador por conta própria.

## Verificar este jogo (de outro programa)

Qualquer programa pode passar um jogo para ele: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. O jogo é adicionado aos jogos monitorados e exibido na aba Jogos. Quando o aplicativo já está aberto, o jogo vai para a janela aberta.

## O que funciona apenas como administrador

Tudo funciona sem privilégios de administrador. Como administrador (clique com o botão direito → Executar como administrador, ou a chave **Executar como administrador** do aGoldenHub no seu cartão), o aGoldenDiagnose executa as seguintes ações sem que o Windows pergunte a cada vez (sem isso, o próprio prompt do Windows pergunta primeiro, a cada vez):

- **Travamentos** ativados ou desativados para um jogo.
- A verificação de **saúde do disco** (desgaste, temperatura, erros).
- As correções **⚡ … para mim** da placa de rede (e seu **Desfazer**).

## No que ele mexe no seu PC

**Windows**

| | |
|---|---|
| **Leituras** | A lista de programas em execução (para notar o início e o encerramento de um jogo monitorado), os arquivos de log e de despejo de memória nas pastas dos jogos que você monitora, o log de eventos do Windows e as leituras de hardware (processador, memória, placa de vídeo, unidades e seus sensores de temperatura, adaptadores de rede, e o driver do adaptador de rede e as configurações de economia de energia após uma queda de internet, tudo somente leitura). |
| **Escritas** | Tudo em uma única pasta, `C:\Users\<you>\aGolden\aGoldenDiagnose`: seus relatórios e logs em `Files` (ou `Documents\aGolden\aGoldenDiagnose\Files` ou `Documents\aGoldenDiagnose`, se uma versão anterior já os mantivesse lá: nada é movido automaticamente), suas configurações em `Settings` (movidas uma vez de `%APPDATA%\aGoldenDiagnose`), sua chave do Claude (se você adicionar uma) criptografada para sua conta do Windows (DPAPI) em `Settings\vault.json`, nunca em texto simples, e um relatório que você exporta como .zip, ou um relatório de queda que você salva como .txt, em `Exports` ao lado dos relatórios (ou `Downloads\aGoldenDiagnose` enquanto essa pasta ainda contiver arquivos). Quando você pressiona **Atualizar** ou **Forçar atualização**, ele baixa a nova versão e substitui seu próprio .exe por ela. Enquanto **Monitore meu PC** está ligado, ele também mantém suas últimas duas leituras (uso e temperaturas de processador, placa de vídeo e memória, e até 5 nomes de programas mais ativos) em `last-readings.json` na pasta de configurações, para que um desligamento súbito possa ser explicado após a reinicialização; desligar **Monitore meu PC** exclui esse arquivo. Nada mais. |
| **Um aviso do aGoldenHub** | Apenas se você usar o [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) e clicar neste aplicativo lá enquanto ele já estiver aberto, e o Windows não permitir que o Hub eleve a janela sozinho (o aplicativo está na bandeja): o Hub escreve `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, contendo um carimbo de data e hora e nada mais. O aplicativo procura esse arquivo cerca de duas vezes por segundo, o exclui e traz sua janela para a frente. Se o aplicativo não o tiver processado após cerca de um segundo, o Hub o exclui sozinho; o aplicativo também exclui um arquivo remanescente ao iniciar. Nada é lido do aviso e nada vai para a internet. `quit.txt` funciona da mesma forma: o aGoldenHub o deixa antes de atualizar ou fechar o aplicativo, e uma segunda cópia deste aplicativo o deixa quando você escolhe **Forçar fechamento e abrir este**; a cópia aberta o exclui e sai da forma normal. |
| **Alterações no Windows** | Nenhuma, a menos que você pressione **Ativar** em uma das **Correções que você pode desfazer** (abaixo), ou ligue **Iniciar com o Windows** ou **Manter ativo**, o que adiciona o aplicativo aos programas que iniciam ao fazer login (a forma normal do Windows, sem tarefa agendada ou serviço). Desligá-los o remove novamente. Com **Manter ativo** ligado, o aplicativo e seu pequeno auxiliar também reiniciam um ao outro se um deles for encerrado. O botão **Arquivos de despejo de memória…** em um jogo, se você o usar, pede ao Windows (uma vez, com um prompt de administrador) para manter um pequeno arquivo de despejo de memória para aquele jogo; pressioná-lo novamente desliga isso. Os botões **… para mim** sob uma queda de internet, se você pressionar um (duas vezes) e concordar com o prompt de administrador do Windows, alteram aquela única configuração do seu cartão de rede para uma das opções que o próprio cartão lista; **Desfazer** sob **O que você alterou** a restaura. Os **Atalhos do Windows** na aba PC apenas abrem as ferramentas próprias do Windows (como o Gerenciador de Dispositivos); eles não alteram nada por si só. |
| **Permissões de administrador** | Não necessárias. Apenas os botões opcionais **Verificação profunda (como administrador)** e **Arquivos de despejo de memória…**, e remover ou devolver regras de firewall que sobraram, pedem por elas, uma vez cada vez, e apenas quando você os pressiona. |
| **Arquivos do jogo** | Nunca alterados, exceto os arquivos de configurações de um jogo que você escolhe salvar na aba **Configurações do jogo** (linha seguinte). Caso contrário, ele apenas lê logs e arquivos de despejo de memória. Ele não toca na memória de um jogo ou em seu anti-cheat. **Verificar os arquivos do jogo** apenas pede ao lançador do jogo para verificá-los (o lançador faz a verificação). De qual lançador um jogo é lido dos arquivos que os lançadores mantêm por conta própria (manifestos de instalação da Epic em `C:\ProgramData\Epic`, `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` de um jogo da GOG, as pastas XboxGames / WindowsApps). |
| **Configurações do jogo** | **Leituras** apenas quando você abre a aba Configurações do jogo ou pressiona **Analisar novamente** (a lista é reutilizada por um minuto; nada roda em segundo plano): pequenos arquivos de configuração (ini, cfg, json, xml e similares) em Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Itinerante, Saved Games, a pasta própria de cada jogo monitorado e a pasta `userdata` da Steam, e o registro sob `HKEY_CURRENT_USER\Software`. **Escritas** apenas quando você pressiona **Salvar alterações** ou **Restaurar**, e apenas o arquivo ou chave de registro que você está vendo: um arquivo de configuração é escrito após uma cópia dele como estava ser mantida; para um jogo que mantém suas configurações em `HKEY_CURRENT_USER\Software\<company>\<game>`, os valores que você alterou são definidos com o próprio `reg.exe` do Windows, após `reg export` da chave inteira. **Backups** vão para `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, uma pasta por arquivo, os 10 mais recentes mantidos (Configurações → Backups mantidos por arquivo); **Restaurar** restaura um (um backup de registro é importado com `reg.exe`). Desligado no início: **Tornar um arquivo somente leitura após salvá-lo** (define a marca de somente leitura do arquivo) e **Aguardar enquanto o jogo está em execução** (uma alteração feita enquanto ele roda é escrita quando ele fecha). Nada é enviado a lugar nenhum, exceto a consulta opcional ao PCGamingWiki (abaixo). |
| **Correções que você pode desfazer** | Apenas quando você pressiona **Ativar** em um relatório, e apenas nas suas próprias configurações do Windows (HKCU, sem administrador): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (uma palavra na linha do .exe daquele jogo: otimizações de tela cheia desligadas, executar como administrador, escala de alta DPI pelo jogo, modo de compatibilidade do Windows 8 ou 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (uma configuração na linha do .exe daquele jogo: a placa de vídeo de alto desempenho, Auto HDR desligado, otimizações para jogos em janela desligadas; e na sua linha `DirectXUserGlobalSettings`, taxa de atualização variável desligada para todos os jogos), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (gravação em segundo plano da Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (capturas da Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 e `AutoGameModeEnabled` = 0 (o botão Xbox, Modo de Jogo), e o plano de energia em uso (o aplicativo executa o próprio `powercfg.exe` do Windows para lê-lo, para definir Alto desempenho, e ao Desfazer para definir o que estava em uso antes; sem administrador). A linha de um jogo pode conter várias dessas; ligar uma ou desfazê-la altera apenas sua própria palavra ou configuração. **Executar como administrador** dá a esse jogo acesso total ao seu PC; o Windows pergunta a cada vez que ele inicia, e alguns jogos ou anti-cheats se recusam a executar dessa forma. O que havia antes é mantido em `fixes.json` na pasta de configurações, com o caminho do .exe de cada jogo que ele alterou (um caminho pode conter seu nome de usuário do Windows); ele permanece no seu PC e nunca está em um relatório ou exportação. **Desfazer** o restaura exatamente. Resetar ou Desinstalar (Zona de perigo) os restaura todos primeiro. |
| **Caches de shader** | Apenas quando você pressiona **Limpar caches de shader…** em um relatório e confirma: ele esvazia os caches de shader dos drivers de gráficos em `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) e `C:\ProgramData\NVIDIA Corporation\NV_Cache`, e o cache de shader da Steam do jogo. |
| **Regras de firewall** | Somente as que você marca em **Regras de firewall que sobraram** (aba PC), depois que o app e então o Windows perguntam (direitos de administrador, só para esse passo). Antes elas são guardadas, e **Restaurar** as grava de novo. |

**Linux**

| | |
|---|---|
| **Leituras** | O que o Linux publica sobre programas em execução em `/proc` (o mesmo lugar de onde `top` lê), os arquivos de log e de crash dos jogos que você monitora (para jogos executados via Proton ou Wine, dentro do próprio prefixo daquele jogo), o log do sistema via `journalctl` (crashes, o driver da placa de vídeo, falta de memória, erros de hardware e de disco) e leituras de hardware de `/sys`, `df` e, em placas NVIDIA, `nvidia-smi`. |
| **Escritas** | Tudo em uma única pasta, `~/aGolden/aGoldenDiagnose`: seus relatórios e logs em `Arquivos` (ou `~/Documentos/aGoldenDiagnose`, se uma versão anterior já os mantivesse lá), suas configurações em `Configurações` (movidas para lá uma vez de `~/.config/aGoldenDiagnose`) e um relatório que você exporta como .zip, ou um relatório de indisponibilidade que você salva como .txt, em `Exports` ao lado dos relatórios (ou `~/Downloads/aGoldenDiagnose` enquanto essa ainda contém arquivos). Quando você pressiona **Atualizar** ou **Forçar atualização**, ele baixa o novo AppImage e o coloca no lugar do antigo. Se você usa a opção de inicialização do Steam (abaixo): o script `~/aGolden/aGoldenDiagnose/agd-run.sh` e alguns pequenos arquivos por jogo executado em `~/aGolden/aGoldenDiagnose/runs`, excluídos assim que o relatório é gerado (ou após 7 dias). Enquanto **Monitore meu PC** está ligado, ele também mantém suas últimas duas leituras (uso e temperaturas do processador, da placa de vídeo e da memória, e até 5 nomes de programas mais ocupados) em `last-readings.json` na pasta de configurações; desligar **Monitore meu PC** exclui esse arquivo. Nada mais. |
| **Alterações no sistema** | Nenhuma, a menos que você ative **Iniciar ao fazer login** ou **Manter ativo**, que colocam um pequeno arquivo, `~/.config/autostart/aGoldenDiagnose.desktop`, na sua própria pasta de inicialização automática, ou **Mostrar no menu de aplicativos**, que coloca um em `~/.local/share/applications`. Desligá-los os exclui. Com **Manter ativo** ligado, seu auxiliar reinicia o aplicativo se ele for encerrado. |
| **Permissões de administrador** | Nunca necessárias. Apenas o botão opcional **Verificação profunda (pede sua senha)**, quando você o pressiona, executa `smartctl` através do prompt de senha do seu sistema (`pkexec`) para ler a saúde de cada disco. Ele apenas lê. |
| **Arquivos do jogo** | Nunca alterados. Ele não se anexa aos jogos (sem ptrace), não lê sua memória e não toca no anti-cheat deles. **Verificar os arquivos do jogo** apenas pede ao Steam para verificá-los. |
| **Caches de shader** | Apenas quando você pressiona **Limpar caches de shader…** em um relatório e confirma: ele esvazia `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` e o cache de shader do Steam do jogo. |

O Linux não permite que um programa externo veja como um jogo terminou, ou se a janela dele parou de responder. Por si só, o app reconhece um travamento pelo que ele deixa para trás: um despejo de núcleo registrado pelo systemd, um relatório de travamento em `/var/crash` (Ubuntu, Mint), uma linha no log do sistema, os próprios arquivos de travamento e log do jogo. O botão exclusivo do Windows **Arquivos de despejo de memória…** não é exibido.

### A opção de inicialização do Steam (Linux, opcional)

Para o quadro completo, inicie um jogo por meio de um pequeno script: **Configurações → Linux → Copiar a opção de inicialização**, e depois no Steam cole-a em **Propriedades → Geral → Opções de inicialização** do jogo. Ela parece com `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Usou a opção de inicialização antes desta versão? Ela estava em `~/.local/share/aGoldenDiagnose`; o aplicativo a moveu e deixou um arquivo de duas linhas no local antigo que transfere para o novo script, para que seus jogos continuem iniciando. Cole a nova opção de inicialização uma vez (as Configurações a mostram), e então aquele arquivo antigo pode ser removido.

- O relatório então terá o **código de saída real** do jogo (ou o sinal que o encerrou, como um segmentation fault) e **tudo o que o jogo imprimiu** enquanto estava em execução, o que frequentemente indica o que deu errado.
- Jogos iniciados desta forma são monitorados mesmo quando **Monitorar jogos dos meus launchers por si mesmos** está desligado.
- Se o aGoldenDiagnose foi fechado enquanto o jogo estava em execução, o relatório é gerado na próxima vez que ele abrir.
- Opcional: o **próprio log do Proton** (desligado até você ativá-lo) pede ao Proton para escrever seu log detalhado para essas execuções e adiciona-o ao relatório. Isso pode deixar o jogo mais lento e aumentar o tamanho do arquivo.
- O script é um arquivo de texto simples que você pode ler: ele inicia o jogo exatamente como o Steam pediu, anota quando ele começou e terminou e seu código de saída, e salva o que o jogo imprimiu. Ele não inicia nada mais e não envia nada para lugar nenhum. Para parar de usá-lo, exclua a opção de inicialização no Steam.

## O que ele envia pela internet

Por si só: nada. Não há conta, não há rastreamento e não há "phone home". Nada é carregado da internet quando ele abre: o verificador ortográfico do Windows está desativado, portanto nenhum dicionário de ortografia é baixado.

**Versões anteriores acessavam a internet por conta própria.** As versões 1.73 e mais antigas verificavam esta página em busca de uma nova versão por conta própria, cerca de um segundo após a abertura (e novamente após você retornar ao aplicativo após 30 minutos), e no Windows elas baixavam um dicionário de ortografia do Google quando abriam. Nada foi instalado, e nada sobre você ou seu PC foi enviado além do que qualquer solicitação web mostra (seu endereço IP, e ao GitHub o nome do aplicativo), mas isso aconteceu sem você pedir. A versão 1.75 corrige ambos, e aqueles downloads mais antigos foram removidos da página Releases (seu código permanece no histórico deste repositório).

Ele acessa a internet apenas para estes casos, e apenas quando o recurso correspondente é usado:

- **Verificar atualizações** (somente quando você pressionar, ou a cada vez que o app abre, se você ativar **Verificar atualizações quando o app abre**, desativado por padrão) consulta a página Releases deste repositório pela versão mais recente. **Atualização** primeiro mostra as notas, data, tamanho e SHA-256 dessa versão, e faz o download dela de lá apenas se você pressionar **Concordar e atualizar** (o GitHub vê seu endereço IP, como em qualquer download). **Forçar atualização** (Configurações → Atualizações, após pressionar pela segunda vez) faz o mesmo com a versão mais recente, mesmo que você já a tenha. O app nunca se atualiza sozinho, e **Configurações → Me avise quando uma atualização estiver disponível** desativa o aviso quando uma nova versão está disponível.
- **Monitore minha internet** (desativado por padrão) faz ping no seu roteador, `1.1.1.1` e `8.8.8.8` e consulta `example.com`, para dizer se sua conexão funciona.
- **Os botões de pesquisa** em um relatório abrem uma pesquisa na web no seu navegador (Brave Search), incluindo a linha **Correções da comunidade e mods de correção**, que pesquisa no Nexus Mods, GitHub, ModDB e na Steam Workshop para aquele jogo. O app em si não pergunta nada a esses sites e não baixa nenhum mod.
- **Problemas conhecidos e correções** (em um relatório, cada um apenas quando você pressiona seu botão) pergunta a um site sobre aquele jogo específico, pelo seu número na Steam, ou pelo seu nome, se não for um jogo da Steam. Nada sobre você ou seu PC é enviado. **PCGamingWiki**: `www.pcgamingwiki.com` (a página do jogo e a lista das seções dessa página). **Steam: notas de correção**: `api.steampowered.com` (a lista de notícias do jogo). **Linux: ProtonDB e anti-cheat** (Somente Linux): `www.protondb.com` (a avaliação do jogo) e `raw.githubusercontent.com` (a lista Are We Anti-Cheat Yet, o arquivo inteiro). Apenas títulos e links são mostrados; as páginas abrem no seu navegador.
- **Pesquisar na Steam** (em **Escolher o jogo…** / **Não é o jogo certo?**, apenas quando você pressiona) envia o nome do jogo que você digitou para `store.steampowered.com` e lista as correspondências, para que você possa dizer qual jogo um programa realmente é. **Pesquisar no PCGamingWiki**, ao lado, envia esse nome para `www.pcgamingwiki.com` e lista suas páginas (um original e seu remaster são páginas separadas). Nada mais é enviado.
- **Capas de jogos das lojas** (Configurações, desativado por padrão) mostra a própria imagem de cada jogo na sua capa na aba Jogos. Jogos da Steam usam primeiro a imagem que a Steam já mantém no seu PC: o app lê do seu pasta da Steam (`appcache\librarycache`), apenas enquanto a configuração está ativada, e nada é carregado para isso; caso contrário, o app consulta `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (jogos da Epic), `api.gog.com` (jogos da GOG) ou `store.steampowered.com` (qualquer outro jogo, apenas quando um jogo da Steam tem o mesmo nome, exceto espaços, traços e marcas ™, para que "Forza Horizon5" encontre "Forza Horizon 5", mas nunca um de seus pacotes adicionais; se o nome estiver errado, **Renomeie** o jogo e ele será procurado novamente; um programa com um nome curto, como `PWAAT.exe`, também é procurado pelo nome da sua própria pasta, "Phoenix Wright Ace Attorney Trilogy", mas um programa auxiliar na pasta de um jogo nunca assume a capa desse jogo). Uma imagem que é de outro jogo: clique com o botão direito na capa → **Capa errada**, e as letras aparecem no lugar (**Procurar sua capa novamente** desfaz isso). Apenas o número da loja ou o nome do jogo é enviado, nada sobre você ou seu PC. Uma imagem que você escolhe (clique com o botão direito em uma capa → **Imagem da capa…**) fica no seu PC e nunca é enviada. **Encontrar uma capa por nome…** no mesmo menu funciona com o interruptor ligado ou desligado: você digita um nome e pressiona Pesquisar (o nome vai para `store.steampowered.com`, nada mais), escolhe o jogo na lista (suas pequenas imagens são carregadas de `steamstatic.com`) e sua capa é baixada uma vez de `steamstatic.com` e mantida no seu PC como a própria imagem desse jogo. Isso muda apenas a capa, não para qual jogo o app a considera.
- **Configurações do jogo: Procurar onde um jogo mantém suas configurações no PCGamingWiki** (Configurações, desativado por padrão): quando ativado e você pressiona a consulta, apenas o nome do jogo vai para `pcgamingwiki.com`; a resposta é a lista de locais nomeados pela wiki, mostrados como "estariam aqui" se não estiverem neste PC.
- **Verificar novas correções** (em um relatório, apenas quando você pressiona) baixa um arquivo, `fixes.json`, deste repositório através de `raw.githubusercontent.com`. Nada é enviado. O arquivo contém textos, links e os nomes de correções que o app já tem; ele não pode adicionar uma mudança ao seu PC que o app não ofereça já.
- **Explicar com IA** (opcional; começa desligado; nada é enviado até você escolher uma IA e pressionar **✨ Explicar**) envia o texto daquele único relatório apenas para a IA escolhida em **Configurações → IA**, com a sua própria chave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Sua lista de modelos é lida de `openrouter.ai/api/v1/models` quando você abre essa escolha (nada sobre você é enviado com ela). **Modelos gratuitos são executados por provedores que podem reter o que você envia ou treinar com isso**; o app diz isso ao lado da escolha, e as **Configurações → Privacidade** da sua conta OpenRouter podem desativar esses provedores.
  - **Outro serviço:** apenas o endereço que você digita (deve começar com `https://`, ou `http://` para um serviço no seu próprio PC); o app adiciona `/chat/completions` a ele. Nada é enviado a lugar nenhum até você digitar um.
  - **Neste PC (Ollama):** apenas `127.0.0.1`: nada sai do PC.
  - Sua chave é mantida criptografada no seu PC (para sua conta Windows) e vai apenas para o endereço da IA à qual pertence. **Testar** envia uma palavra ("Responda com a única palavra OK").
- **Explicar cada relatório individualmente** (opcional, desativado por padrão) faz o mesmo que pressionar **Explicar**, sozinho, pela primeira vez que um relatório de falha é aberto: o texto desse relatório vai para a IA que você configurou (a IA escolhida em Configurações → IA). Relatórios de jogos que fecharam normalmente são deixados de lado.
- **Pergunte sobre isso** (na aba PC, apenas quando você pressiona **✨ Perguntar**) envia sua pergunta, com o que o app encontrou e sugeriu para aquele único problema (para uma queda de internet: o nome, driver e configurações do cartão de rede), para a mesma IA (a escolhida em Configurações → IA, em seu endereço acima). Uma resposta longa pode levar até 3 solicitações para uma pergunta (quando uma resposta atinge o limite de comprimento, o app pede para continuar, no máximo duas vezes); cada solicitação conta na sua própria chave. **✨ Perguntar à IA sobre este jogo** (na aba Jogos, para um jogo com relatórios de problema, apenas quando você pressiona **Perguntar** na sua janela) envia o nome desse jogo, seus últimos 6 relatórios de problema (o que o app encontrou em cada: seu título e por quê, as descobertas, os fatos, o módulo em que parou, as linhas de log que importam e os eventos de erro do Windows), as correções do Windows para ele que estão ativadas (com as contagens de relatórios de problema antes e desde que o app ativou cada uma) e quantas vezes ele fechou normalmente desde então, para a mesma IA. Nomes de usuário e de PC são removidos primeiro. A última resposta é mantida no seu PC para esse jogo. Até 3 solicitações, como acima. **Relatar** apenas abre o formulário de problema desta página no seu navegador; nada é publicado até você publicar.
- **✨ Consultar** (na aba PC, em um programa das listas, apenas quando você pressiona) envia o nome, o que o arquivo diz (o que é, fabricante, versão, pasta, quem o assinou e quantas cópias rodam), quanto ele usa e o quanto o PC está ocupado para a mesma IA. **✨ Consultar todos** envia os nomes das duas listas com o fabricante, quem assinou e a pasta de cada um. Os nomes de usuário e do PC são retirados antes. **Pesquisar na web** abre o Google no seu navegador com o nome do programa.
- **Encontrar correções na web** (em um relatório, apenas quando você pressiona; requer Claude, ou OpenRouter com **Deixar "Encontrar correções" pesquisar na web através do OpenRouter** ativado, também desativado por padrão) envia aquele único relatório para a sua própria IA, que pesquisa na web por correções: o jogo, o erro, o que a página do relatório mostra (os números, coisas para tentar, correções que você ativou e como elas se saíram, o que mais estava em execução) e, de cada log que o app coletou, cada linha de erro e as últimas 50 linhas (no máximo cerca de 14.000 caracteres de logs). Seu nome de usuário do Windows e nome do PC são substituídos por `*` antes de qualquer coisa ser enviada. Vai apenas para `api.anthropic.com` (Claude) ou `openrouter.ai` (OpenRouter).
- **Temperaturas do LibreHardwareMonitor** (apenas se você o executar): o app lê as temperaturas do processador, da memória e da placa-mãe do próprio servidor web do LibreHardwareMonitor no seu PC (`127.0.0.1:8085`), porque o Windows não pode fornecê-las sem um driver. Nada sai do PC, e nada é solicitado enquanto ele não estiver em execução (ele verifica novamente a cada 2 minutos).
- **Leituras do MSI Afterburner** (apenas com o interruptor **Usar leituras de uma ferramenta de monitoramento que já está em execução** ativado; ele está desativado por padrão, e apenas se você executar o MSI Afterburner): o app lê o bloco de leituras que o MSI Afterburner compartilha no seu PC (sua memória compartilhada, somente leitura) e usa apenas para uma leitura que não conseguiu obter sozinho: a carga, temperatura, memória de vídeo e energia da placa de vídeo (é assim que placas AMD e Intel as obtêm), e a carga e temperatura do processador. Suas outras leituras (velocidades de ventoinha, tensões, clocks, taxa de quadros…) são listadas sob o bloco ao qual pertencem, pelos próprios nomes da ferramenta. Nada sai do PC, nada é iniciado ou instalado, e as configurações do MSI Afterburner não são tocadas. Ideia: B.K.
- **Temperaturas em Celsius, Fahrenheit ou Kelvin**: Configurações → PC e internet → **Mostrar temperaturas em** (Celsius por padrão; o gráfico de temperatura de um relatório permanece em °C).
- **De onde uma leitura vem** é escrito ao lado dela: clique no bloco Processador, Memória RAM ou Placa de vídeo na aba PC, e cada valor termina com sua fonte (Windows, a própria ferramenta do driver da placa de vídeo, LibreHardwareMonitor ou MSI Afterburner). Uma lista **Fontes** abaixo deles mostra todas as fontes que têm um valor agora; com duas ou mais, você clica na que o bloco deve mostrar (mantida nas configurações do app; **Padrão** desfaz isso).

## Verifique você mesmo

Nada aqui está oculto ou embaralhado: os arquivos nos downloads são exatamente esses arquivos, como estão. Você pode abrir o .exe com o 7-Zip, ou executar o AppImage com `--appimage-extract`, e comparar.

- **O código** está em `desktop/` (o próprio aplicativo), `web/` (as telas), `desktop/win-reader.js` (a parte que solicita ao Windows a lista de processos, o log de eventos e o hardware; veja "Como ele se comunica com o Windows" acima) e `desktop/linux-helper.js` (o mesmo para Linux).
- **Verifique o SHA-256 de um download.** As notas de lançamento listam o SHA-256 de cada arquivo (o GitHub também o exibe, ao lado de cada arquivo na página de lançamento). No Windows, no PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  No Linux: `sha256sum aGoldenDiagnose.AppImage`. Os dois devem ser iguais.
- **Os downloads são construídos aqui, de forma aberta.** Cada lançamento é feito pelas próprias máquinas do GitHub a partir do código neste repositório: veja a aba **Actions**. As notas de lançamento fornecem o SHA-256 de cada arquivo e um link para a execução que o construiu. Cada lançamento é primeiro criado como **rascunho**: seus arquivos são verificados e testados, e somente então é publicado manualmente. O Verificar atualizações do aplicativo só enxerga lançamentos publicados.
- **Cada download carrega uma atestação assinada.** O GitHub assina um registro dizendo exatamente qual execução de build, a partir de qual commit deste repositório, criou cada arquivo. Com a [ferramenta de linha de comando do GitHub](https://cli.github.com) você pode verificar um download você mesmo:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (ou `aGoldenDiagnose.AppImage`). Se o arquivo foi alterado de alguma forma após ser compilado aqui, a verificação falha.
- **Varreduras de vírus:** quando as notas de lançamento listam links do VirusTotal, `aGoldenDiagnose.exe`, o AppImage e `aGoldenDiagnose-windows.zip` foram enviados para lá logo após serem compilados, e os links mostram o que cerca de 70 motores de antivírus pensam sobre eles.
- **Sem servidor de logs, sem upload oculto.** O próprio log do aplicativo permanece no seu PC. Os únicos locais para os quais ele se conecta estão listados acima, em "O que ele envia pela internet".
- **Compile você mesmo no Windows,** com Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  O resultado é `desktop\dist\aGoldenDiagnose.exe`.
- **Compile-o você mesmo no Linux,** com Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

  O resultado é `desktop/dist/aGoldenDiagnose.AppImage`.

## Removendo-o

**Windows:** a maneira mais simples é **Configurações → Zona de perigo → Desinstalar**: isso restaura as **Correções que você pode desfazer**, remove o app de iniciar com o Windows e do menu Iniciar, exclui suas configurações em `C:\Users\<you>\aGolden\aGoldenDiagnose` e, em seguida, informa onde está o `aGoldenDiagnose.exe` para que você possa excluí-lo. Seus relatórios (a pasta `Arquivos` dele) permanecem, a menos que você marque **Também excluir meus arquivos salvos** na janela pop-up; uma pasta que você escolheu manualmente para os relatórios sempre permanece. Manualmente: desative as correções primeiro (**Desfazer** em um relatório, ou remova os valores listados sob **Correções que você pode desfazer** acima), desative **Iniciar com o Windows** e **Manter ativo** se estiverem ativados, saia dele (clique com o botão direito no ícone dele ao lado do relógio → Sair) e, em seguida, exclua `aGoldenDiagnose.exe` e `C:\Users\<you>\aGolden\aGoldenDiagnose` (ou desinstale-o do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Configurações → Zona de perigo → Desinstalar** exclui suas configurações em `~/aGolden/aGoldenDiagnose` e suas entradas de autostart e menu, e informa onde está o AppImage; seus relatórios permanecem, a menos que você marque a caixa. Manualmente: desative **Iniciar ao fazer login**, **Manter ativo** e **Mostrar no menu de aplicativos** se você os tivesse ativado, remova a opção de inicialização dos seus jogos no Steam se a tiver usado, saia dele pelo ícone na bandeja, exclua o AppImage e `~/aGolden/aGoldenDiagnose` (e `~/.local/share/aGoldenDiagnose/agd-run.sh`, se ainda estiver lá de uma versão anterior).

## Notas

- **Sem sincronização nesta cópia.** Esta cópia não possui sincronização nem forma de fazer login em um servidor de sincronização. Versões até a 1.118 mostravam um interruptor do Claude em Configurações por engano (ele pertence à cópia do próprio proprietário); ele nunca fez nada aqui (nada foi enviado) e esta página descreveu incorretamente a sincronização até 1 de dezembro de 2026.
- Windows 10 e 11, 64 bits. Linux, 64 bits, com systemd (a maioria das distribuições) para as leituras do log do sistema.
- As leituras de temperatura e consumo de energia da placa de vídeo exigem uma placa NVIDIA no Windows, ou o MSI Afterburner em execução com o interruptor para isso ativado (qualquer placa); no Linux, elas também funcionam em placas AMD. O restante funciona em qualquer uma.
- Ocultar seus nomes ao exportar substitui seu nome de usuário, o nome da sua pasta inicial e o nome do seu PC em qualquer lugar em que apareçam (nomes com menos de 3 letras são deixados como estão, pois corresponderiam a palavras comuns). Outras coisas que um jogo grava em seus próprios logs, como um nome de jogador no jogo, permanecem como estão: verifique o .zip antes de enviá-lo, se isso for importante para você.
- O ícone da bandeja no Linux requer uma área de trabalho que exiba ícones de bandeja (KDE, Cinnamon e Xfce exibem; o GNOME precisa da extensão AppIndicator).
- **Steam Deck:** use-o no Modo Desktop. No Modo Jogo, não há bandeja nem janela para alternar; a Opção de inicialização do Steam ainda registra cada execução, e o relatório é gerado na próxima vez que você abrir o aplicativo no Modo Desktop.
- **Steam instalado como Flatpak:** o Steam não consegue ver o script da opção de inicialização até você permitir isso uma vez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Uso de gráficos por jogo: placas NVIDIA através do `nvidia-smi`; placas AMD e Intel através dos contadores por programa do próprio kernel (nenhuma ferramenta extra necessária).
- Este é um projeto de hobby, fornecido como está, sem garantia. Não é afiliado a nenhum jogo, lançador ou fabricante de hardware.
- Encontrou um problema? Abra uma issue neste repositório (o formulário lembra você para manter detalhes pessoais fora dele). Encontrou um problema de segurança? Por favor, reporte-o em particular, conforme explicado em [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Cada versão e tudo o que mudou nela está no [changelog](CHANGELOG.md). Cada lançamento também lista os arquivos que mudaram e links para as diferenças exatas.

## Licença

MIT: veja [LICENSE](LICENSE).
