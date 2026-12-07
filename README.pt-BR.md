<!-- source-sha256: 1a710c462b05b30683a942d5459c49ca907e333beb1240f0e82d1d74d221e9f2 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenDiagnose

Um aplicativo para Windows e Linux que monitora seus jogos, seu PC e sua conexão com a internet, e reúne tudo sobre uma queda ou travamento em um relatório que você pode ler.

É gratuito e de código aberto: o código neste repositório é exatamente o que os downloads são construídos a partir, então qualquer um pode verificar o que ele faz antes de executá-lo.

> [!WARNING]
> **Se usado incorretamente, isso pode alterar o comportamento do Windows ou da sua conexão com a internet.** A maior parte apenas lê,
> mas os botões **⚡ … para mim** alteram as configurações do Windows (as configurações da placa de rede) e os despejos de memória (crash dumps) podem ser ativados para um jogo. Cada correção de rede tem um **Desfazer**. Use uma correção por vez e pressione **Desfazer** se algo piorar.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

| Seus jogos | Um relatório de falha |
|---|---|
| [![A aba "Jogos"](screenshots/games.png)](screenshots/games.png) | [![Um relatório de falha: o que aconteceu, o que tentar, correções que você pode desfazer, a prova](screenshots/report.png)](screenshots/report.png) |
| **Todos os relatórios: histórico de falhas, padrões, a lista** | **PC e internet (com "Monitorar meu PC" e "Monitorar minha internet" ativados)** |
| [![Todos os relatórios](screenshots/reports-all.png)](screenshots/reports-all.png) | [![A aba "PC"](screenshots/pc.png)](screenshots/pc.png) |
| **Configurações (tudo começa aqui)** | **Verificar atualizações** |
| [![A aba "Configurações"](screenshots/settings.png)](screenshots/settings.png) | [![A tela de atualização](screenshots/update.png)](screenshots/update.png) |

| Escolher o jogo: Pesquisar Steam | Escolher o jogo: Pesquisar PCGamingWiki |
|---|---|
| [![Qual jogo é este? após Pesquisar Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Qual jogo é este? após Pesquisar PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Os jogos e os PCs nessas imagens são fictícios para o exemplo.

## O que ele faz

- **Travamentos do jogo.** Você escolhe os jogos para monitorar. Quando um deles fecha sozinho, trava ou sai com um erro, o app coleta os arquivos de log e os despejos de memória desse jogo, e o que o sistema registrou naquele momento, em um relatório, com a causa provável no topo. Os relatórios podem ser exportados como um .zip para enviar a alguém que possa ajudar.
- **Monitoramento de PC e internet.** Processador, memória, placa de vídeo, discos e conexão, mostrados ao vivo. Quando algo dá errado (memória quase cheia, placa de vídeo superaquecendo, conexão caindo) é registrado com o horário.
- **Verificação de saúde.** Uma análise das causas comuns de problemas: erros no log do sistema, espaço livre, drivers, memória.
- **Padrões.** A aba Relatórios também analisa os relatórios em conjunto: o mesmo jogo falhando repetidamente, o mesmo arquivo de driver nos travamentos de diferentes jogos, ou vários jogos falhando em minutos um do outro (o que aponta para o PC, não para os jogos).
- **Correções da web.** Um relatório tem botões que pesquisam na web por aquele jogo e aquele erro.
- **Compartilhando um relatório.** Exporte-o como um .zip; você pode escolher substituir seu nome de usuário e o nome do seu PC por asteriscos em todos os arquivos do .zip primeiro (o relatório mantido em seu PC não é alterado).
- **Pedindo ajuda no Discord.** **Copiar para o Discord** coloca uma versão resumida do relatório na área de transferência (com seu nome de usuário e o nome do seu PC ocultos), pronta para colar.
- **Histórico de travamentos.** A aba Relatórios mostra quais jogos tiveram mais problemas recentemente, e para um jogo: quantos, nos últimos 7 e 30 dias, quanto tempo ele costuma rodar antes de falhar, os tipos de problema e uma barra por semana nos últimos 12 semanas.
- **Correções que você pode desfazer** (Windows). Em um relatório, alterações que você pode tentar uma de cada vez, com uma pesquisa. Para aquele jogo apenas: otimizações de tela cheia desativadas, a placa de vídeo de alto desempenho, executar como administrador (dá ao jogo acesso total ao seu PC, o Windows pergunta toda vez que ele inicia, e alguns jogos ou anti-cheats se recusam a rodar dessa forma), o jogo faz seu próprio dimensionamento de alta DPI, Auto HDR desativado, otimizações para jogos em janela desativadas, modo de compatibilidade Windows 8 ou Windows 7. Para todos os jogos: gravação em segundo plano da Barra de Jogos do Xbox desativada, suas capturas desativadas, o botão Xbox do controle não o abrindo mais, Modo de Jogo desativado, taxa de atualização variável para jogos em janela desativada e o plano de energia de Alto Desempenho do Windows. Nada muda até você pressionar **Ativar**; **Desfazer** restaura exatamente o que estava antes, e Resetar e Desinstalar na Zona de Perigo desfazem tudo primeiro. Cada correção que o app ativou mostra os relatórios de problemas nos 7 dias anteriores e desde então, contados de seus próprios relatórios em seu PC, e os que ajudaram são listados primeiro.
- **Iniciar um jogo em uma janela.** Para jogos construídos em Unity, Unreal Engine ou Source, um relatório mostra a opção de inicialização que inicia esse jogo em uma janela ou sem borda, para colar em seu iniciador. O app identifica o mecanismo pelos arquivos ao lado do jogo; ele não altera nada sozinho.
- **Problemas conhecidos e patches para um jogo.** Em um relatório, um botão para cada site, solicitado apenas quando você o pressiona: [PCGamingWiki](https://www.pcgamingwiki.com) (os títulos das seções de correção do jogo, cada um abrindo a wiki), Steam (as últimas notícias e notas de patch do jogo; um dos 3 dias anteriores ao problema apontado) e no Linux [ProtonDB](https://www.protondb.com) e [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Abaixo deles, **Mais coisas para tentar**: a lista de correções do app, que **Verificar novas correções** atualiza desta página sem uma nova versão do app.
- **Não é o jogo certo? Escolha você mesmo.** O app nomeia um jogo a partir dos detalhes do arquivo de seu programa, que pode ser o nome de outra edição. **Escolher o jogo…** em um jogo, ou **Não é o jogo certo?** em um relatório, define seu nome e, se você quiser, qual jogo ele é: **Pesquisar no Steam** e **Pesquisar no PCGamingWiki** (cada um apenas quando você o pressiona) listam as correspondências para o nome que você digitou, ou você cola o link ou número do jogo do Steam. O nome é usado para os relatórios e pesquisas do jogo, o número do Steam para as notas de patch e a página do PCGamingWiki para aquele botão em um relatório.
- **Correções rápidas em um relatório.** **Verificar os arquivos do jogo** pede ao iniciador do jogo para verificar seus arquivos: o Steam os verifica sozinho, o Epic Games Launcher abre sua própria verificação, o GOG Galaxy abre a página do jogo e, para Battle.net, o app EA, o Ubisoft Connect e o app Xbox, ele diz onde está o reparo deles; **Limpar caches de shader…** limpa os caches de shader dos drivers de vídeo e do Steam do jogo depois de mostrar seus tamanhos (eles são reconstruídos sozinhos).
- **Alterações de driver.** A aba Relatórios aponta quando os problemas começaram após a atualização do driver de vídeo ou do sistema.
- **Quedas de internet investigadas.** Após uma queda, o app lê o nome, driver e configurações da placa de rede e diz o que tentar. Um botão **… para mim** altera uma configuração da placa para você (o Windows pergunta primeiro) e **Desfazer** a restaura. O **relatório de interrupção** lista cada queda com seu horário e duração, pronto para enviar ao seu provedor.
- **O que você mudou.** Anote o que você mudou sozinho (por exemplo, "novo cabo Cat 6"), ao lado das alterações que o app fez para você, com as quedas por dia antes e depois de cada uma, para que você possa ver se ajudou.
- **Explicar com IA (opcional).** Um relatório ou um problema pode ser explicado pela IA que você escolhe em Configurações → IA, sempre com sua própria chave: Claude, OpenRouter (modelos gratuitos marcados), qualquer serviço compatível com OpenAI ou um modelo de IA local em seu PC. **Perguntar sobre isso** faz uma pergunta sobre um problema na aba PC. **Explicar cada relatório individualmente** explica um novo relatório de travamento na primeira vez que você o abre. Todos eles estão desativados até que você os configure.
- **A IA fica fora da vista até que você queira.** Configurações → IA → **Mostrar recursos de IA** inicia desativado: até que você o ative, nada sobre IA aparece em qualquer lugar do app (sem botões Explicar ou Perguntar, sem configurações de IA), todas as configurações de IA estão desativadas e nada é enviado a uma IA. Desativá-lo novamente também desativa suas configurações de IA.
- **Listas longas permanecem organizadas.** Cada lista que pode ficar longa tem uma caixa de pesquisa e qualquer coisa que se acumule pode ser descartada, oculta ou arquivada.
- **Link "Feito com" (desativado por padrão).** Uma caixa de seleção **Adicionar um link "Feito com"** fica ao lado de **Copiar o resumo** e **Copiar para o Discord** em um relatório. Quando marcada, o texto copiado termina com uma linha em branco e `Feito com aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nada mais é adicionado e nada é enviado; o app lembra sua escolha neste PC.
- **Atualizações que você escolhe.** **Verificar atualizações** fica no topo. O app nunca verifica sozinho, a menos que você ative **Configurações → Verificar atualizações quando o app abrir** (desativado por padrão). Quando uma nova versão estiver disponível, o botão se transforma em **Atualizar para a v…**. **Configurações → Atualizações** também tem **Forçar atualização**, que instala a versão mais recente novamente, mesmo que seja a que você já tem (útil quando uma atualização travou). **Configurações → Atualizações → Instalar imediatamente quando eu pressionar Verificar atualizações** (desativado por padrão): ativado, uma verificação que você inicia vai direto para a tela **Concordar e atualizar** para a versão encontrada; desativado, ele apenas mostra o que encontrou e espera por **Atualizar para a v…**.
- **Sua aparência.** Tema escuro, claro ou AMOLED, tamanho do texto e minimizar ou fechar para a bandeja do sistema.
- **Iniciar a configuração.** Na primeira vez que você o abrir (e uma vez após uma atualização), uma configuração rápida percorre todas as configurações, uma tela de cada vez, todas desativadas até que você as ative. **Pular a configuração inicial** deixa tudo desativado; **Configurações → Configuração inicial → Executar a configuração inicial novamente** a executa novamente.
- **Perguntar antes de sair** (desativado por padrão): o X e **Sair** perguntam primeiro. A pergunta tem uma caixa **Não perguntar novamente**: marcando-a e pressionando **Sair** desativa essa configuração novamente.
- **Configurações → Zona de Perigo** (fechada até que você a abra): **Redefinir o app**, **Desinstalar** e **Desinstalar e excluir suas configurações**. Cada botão deve ser pressionado 3 vezes, então o app pergunta mais uma vez e mostra exatamente o que será excluído. Os arquivos que você salvou com ele permanecem.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français (traduzido manualmente), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Os outros 13 foram traduzidos com um modelo de IA local e depois revisados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

A configuração inicial pergunta primeiro (Como no Windows, ou um idioma). **Configurações → Idioma** muda a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa (pelo nome do idioma, seu nome em inglês ou seu código). Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado. Relatórios de falhas, cópias e respostas de IA seguem o idioma; logs do jogo e mensagens do Windows permanecem como estão.

## Download e execução

Tudo começa **desligado** em ambos os sistemas: cada interruptor em **Configurações** está desligado na primeira vez que você o abre, incluindo o monitoramento do seu PC, sua internet e seus jogos, notificações, iniciar com o Windows, manter ativo, as opções da bandeja, as opções de IA e **Verificar atualizações ao abrir o aplicativo**. (As poucas configurações que são valores, como quando a memória é considerada quase cheia, começam com um valor sensato, mas não fazem nada até que você ligue o monitoramento.) Abra **Configurações** e ligue o que desejar.

**Windows 10 e 11 (64-bit)**

1. Obtenha o **aGoldenDiagnose.exe** da [latest release](../../releases/latest).
2. Execute-o de qualquer pasta que preferir (Downloads, Área de Trabalho, um pen drive…). Não há nada para instalar, e você pode mover o .exe para outro lugar mais tarde: ele continua funcionando.

Onde quer que o .exe esteja, tudo que o aplicativo armazena vai para uma pasta, `C:\Users\<you>\aGolden\aGoldenDiagnose`: suas configurações em `Settings` e seus relatórios em `Files` (a menos que você escolha outra pasta em Configurações). Não há programa auxiliar: desde a versão 2.0, o aplicativo pede ao próprio Windows (um `bin\agd-helper.exe` de uma versão anterior é excluído na primeira vez que a versão 2.0 ou posterior é iniciada). (O próprio aplicativo, como qualquer aplicativo de arquivo único construído com Electron, descompacta seus próprios arquivos de programa em `%LOCALAPPDATA%\Temp\aGoldenDiagnose` cada vez que é aberto; nada seu é mantido lá.)

Atualizar de uma versão anterior move suas configurações uma vez de `%APPDATA%\aGoldenDiagnose` para essa pasta (a pasta antiga é excluída somente após a cópia ser verificada). Suas configurações e relatórios são mantidos. (Uma cópia da edição antiga, da 1.78 à 1.118, atualiza-se para o único .exe através de `aGoldenDiagnose-windows.zip` na página de lançamento; esse zip contém o .exe e um arquivo placeholder inofensivo chamado `agd-helper.exe` (algumas palavras de texto, não um programa), e o único .exe limpa a pasta antiga na primeira execução. Uma cópia que foi atualizada com a versão 1.119 à 1.146 ainda pode ter uma pasta `resources` ao lado do .exe, contendo `app.asar` e `elevate.exe`: nada os usa, exclua essa pasta manualmente. Novos downloads nunca precisam do zip.)

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza os aplicativos aGolden no Windows (ele coloca o aGoldenDiagnose.exe em `C:\Users\<you>\aGolden\aGoldenDiagnose`; suas configurações e relatórios são mantidos). Ele só mostra o que encontrou quando você pressiona **Verificar atualizações** e não instala nada até que você pressione **Atualizar**.

O Windows pode exibir "O Windows protegeu seu PC" na primeira vez, porque o arquivo não tem uma assinatura paga. Escolha **Mais informações → Executar de qualquer forma**.

**Como ele se comunica com o Windows (sem programa auxiliar).** Tudo que o aGoldenDiagnose precisa do Windows é solicitado pelo próprio aplicativo, a partir de seu próprio código, através das funções nativas do Windows (as mesmas que o Gerenciador de Tarefas e o Visualizador de Eventos usam), com a pequena biblioteca de código aberto [koffi](https://koffi.dev) (licença MIT) que permite que o aplicativo os chame. Nenhum outro programa é gravado em disco ou executado para ele. Esse código é [`desktop/win-reader.js`](desktop/win-reader.js), um único arquivo que você pode ler; ele é executado como uma segunda cópia do próprio .exe do aplicativo, iniciado pelo aplicativo.

- **O que ele faz:** ele observa jogos de fora, da mesma forma que o Gerenciador de Tarefas (se está rodando, quanta CPU,
  memória e placa de vídeo ele usa, se sua janela responde, como terminou), lê o log de eventos do Windows sobre uma falha,
  encontra e copia os logs e arquivos de falha do jogo para o relatório, lê as temperaturas e o estado da placa de rede para
  a aba PC, lê o que **Check my PC** verifica (unidades, memória, Windows Update, Windows Security, o plano de energia,
  as configurações da placa de rede e suas entradas no log de eventos, e para jogos: se os runtimes Microsoft Visual C++ e os arquivos DirectX mais antigos estão instalados, as configurações de tempo limite do driver de vídeo, GPU scheduling, Memory integrity, Game Mode e gravação em segundo plano do Game Bar, lido do registro, o código de parada no topo de cada despejo de tela azul em C:\Windows\Minidump quando o Windows permite que seja lido, e as datas de instalação de programas, drivers e atualizações do Windows dos últimos 60 dias, para mostrar o que mudou logo antes de as falhas começarem; Pergunta sobre isso (Claude) obtém apenas a quantidade, nunca os nomes. O relatório lista programas e atualizações instalados nos últimos 60 dias: verifique-o antes de compartilhá-lo.), e abre as próprias ferramentas do Windows (Gerenciador de Dispositivos e similares) quando você pressiona seus botões.
- **O que pode fazê-lo fazer qualquer coisa:** apenas aGoldenDiagnose. O aplicativo o inicia e se comunica com ele através de seu próprio pipe privado (sua entrada padrão); nenhum outro programa pode escrever nele, e ele não abre nenhuma porta de rede, nenhum pipe nomeado e nenhum arquivo para receber ordens.
- **O que ele nunca faz:** ele não injeta nada em jogos ou lê sua memória, não baixa nada e não envia nada para lugar nenhum. Os únicos programas que ele inicia são o `nvidia-smi` da própria NVIDIA (para a temperatura da placa de vídeo, se você tiver uma), as ferramentas do Windows quando você pressiona seus botões, o Windows PowerShell para os casos listados abaixo, e o próprio aGoldenDiagnose novamente se **Keep alive** estiver ligado (e apenas um arquivo cujos próprios detalhes dizem que é aGoldenDiagnose).
- **Forçar o fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma janela pop-up diz isso e pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fecha essa cópia; nada mais é executado. **Não** deixa tudo como está.
- **Onde o Windows PowerShell é usado** (o próprio do Windows, oculto, nunca em segundo plano em um temporizador): quando você pressiona
  **Check my PC**, abre a página da placa de rede ou um relatório verifica o que os jogos precisam (para ler os dados de gerenciamento do Windows: saúde das unidades, memória, atualizações do Windows, Windows Security, as configurações da placa de rede); nos dois passos que pedem direitos de administrador, somente após você pressioná-los (o Windows pergunta primeiro todas as vezes): **Deep check (as administrator)** e os botões **⚡ … for me** da placa de rede (e seus **Undo**); e quando você ativa ou desativa os despejos de tela azul do Windows para um jogo, que escreve a própria configuração do Windows através do `reg.exe` do Windows, como administrador (o Windows pergunta primeiro), com apenas um nome de jogo simples e uma pasta.

**Linux (64-bit)**

1. Obtenha o **aGoldenDiagnose.AppImage** da [última versão](../../releases/latest).
2. Torne-o executável e inicie-o: clique com o botão direito nele → Propriedades → "Permitir executar arquivo como programa", ou em um terminal `chmod +x aGoldenDiagnose.AppImage` então `./aGoldenDiagnose.AppImage`. Não há nada para instalar.

Se não iniciar, seu sistema pode estar faltando o FUSE 2, que AppImages usam (no Ubuntu 22.04 e mais recente: `sudo apt install libfuse2`, ou `libfuse2t64` no 24.04). Ele nunca solicita direitos de administrador por si só.

## O que funciona apenas como administrador

Tudo funciona sem direitos de administrador. Como administrador (clique com o botão direito → Executar como administrador, ou a opção **Executar como administrador** no cartão do aGoldenHub), o aGoldenDiagnose faz isso sem que o Windows pergunte a cada vez (sem isso, o próprio prompt do Windows pergunta primeiro, a cada vez):

- **Crash dumps** ligado ou desligado para um jogo.
- A verificação da **saúde do disco** (desgaste, temperatura, erros).
- As correções de **⚡ … para mim** da placa de rede (e seus **Desfazer**).

## O que ele acessa no seu PC

**Windows**

| | |
|---|---|
| **Leituras** | A lista de programas em execução (para detectar o início e o fechamento de um jogo monitorado), os arquivos de log e despejo de memória (crash-dump) nas pastas dos jogos que você monitora, o log de eventos do Windows e leituras de hardware (processador, memória, placa de vídeo, unidades e seus sensores de temperatura, adaptadores de rede e as configurações de driver e economia de energia do adaptador de rede após uma queda de internet, tudo em modo somente leitura). |
| **Escritas** | Tudo em uma única pasta, `C:\Users\<you>\aGolden\aGoldenDiagnose`: seus relatórios e logs em `Files` (ou `Documents\aGolden\aGoldenDiagnose\Files` ou `Documents\aGoldenDiagnose`, se uma versão anterior já os mantinha lá: nada é movido por conta própria), suas configurações em `Settings` (movidas para lá uma vez de `%APPDATA%\aGoldenDiagnose`), sua chave Claude (se você adicionar uma) criptografada para sua conta Windows (DPAPI) em `Settings\vault.json`, nunca em texto simples, e um relatório que você exporta como um .zip, ou um relatório de falha que você salva como um .txt, em `Exports` ao lado dos relatórios (ou `Downloads\aGoldenDiagnose` enquanto ainda houver arquivos lá). Quando você pressiona **Atualizar** ou **Forçar atualização**, ele baixa a nova versão e substitui seu próprio .exe por ela. Enquanto **Monitorar meu PC** estiver ligado, ele também mantém seus últimos dois minutos de leituras (uso e temperaturas do processador, placa de vídeo e memória, e até 5 nomes de programas mais ativos) em `last-readings.json` em sua pasta de configurações, para que um desligamento repentino possa ser explicado após a reinicialização; desligar **Monitorar meu PC** exclui esse arquivo. Nada mais. |
| **Uma nota do aGoldenHub** | Somente se você usar o [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) e clicar neste aplicativo lá enquanto ele já estiver aberto, e o Windows não permitir que o Hub levante a janela sozinho (o aplicativo fica na bandeja): o Hub grava `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, contendo um carimbo de data/hora e nada mais. O aplicativo procura esse arquivo cerca de duas vezes por segundo, o exclui e traz sua janela para a frente. Se o aplicativo não o pegar após cerca de um segundo, o Hub o exclui sozinho; o aplicativo também exclui um arquivo restante ao iniciar. Nada é lido da nota e nada vai para a internet. `quit.txt` funciona da mesma forma: o aGoldenHub o deixa antes de atualizar ou fechar o aplicativo, e uma segunda cópia deste aplicativo o deixa quando você escolhe **Forçar o fechamento e abrir este**; a cópia aberta o exclui e sai normalmente. |
| **Alterações no Windows** | Nenhuma, a menos que você pressione **Ligar** em uma das **Correções que podem ser desfeitas** (abaixo), ou ligue **Iniciar com o Windows** ou **Manter ativo**, que adicionam o aplicativo aos programas que iniciam quando você faz login (a maneira normal do Windows, sem tarefa agendada ou serviço). Desligá-los o remove novamente. Com **Manter ativo** ligado, o aplicativo e seu pequeno auxiliar também iniciam um ao outro novamente se um deles for encerrado. O botão **Despejos de memória…** em um jogo, se você usá-lo, pede ao Windows (uma vez, com um prompt de administrador) para manter um pequeno despejo de memória para aquele jogo; pressioná-lo novamente desativa isso. Os botões **… para mim** sob uma queda de internet, se você pressionar um (duas vezes) e concordar com o prompt de administrador do Windows, alteram essa configuração específica do seu cartão de rede para uma das opções listadas pelo próprio cartão; **Desfazer** sob **O que você alterou** o restaura. Os **Atalhos do Windows** na guia PC apenas abrem as próprias ferramentas do Windows (como o Gerenciador de Dispositivos); eles não alteram nada por si mesmos. |
| **Direitos de administrador** | Não são necessários. Apenas os botões opcionais **Verificação profunda (como administrador)** e **Despejos de memória…** solicitam isso, uma vez cada, e apenas quando você os pressiona. |
| **Arquivos do jogo** | Nunca alterados. Ele apenas lê logs e despejos de memória. Não toca na memória de um jogo ou em seu anti-cheat. **Verificar os arquivos do jogo** apenas pede ao launcher do jogo para verificá-los (o launcher faz a verificação). De qual launcher um jogo é proveniente é lido dos arquivos que os próprios launchers mantêm (manifestos de instalação do Epic em `C:\ProgramData\Epic`, `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state`, as pastas XboxGames / WindowsApps). |
| **Correções que podem ser desfeitas** | Somente quando você pressiona **Ligar** em um relatório, e apenas em suas próprias configurações do Windows (HKCU, sem administrador): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (uma palavra na linha do .exe desse jogo: otimizações de tela inteira desativadas, executar como administrador, dimensionamento de alta DPI pelo jogo, modo de compatibilidade com Windows 8 ou 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (uma configuração na linha do .exe desse jogo: a placa de vídeo de alto desempenho, Auto HDR desativado, otimizações para jogos em janela desativadas; e em sua linha `DirectXUserGlobalSettings`, taxa de atualização variável desativada para todos os jogos), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (gravação em segundo plano da Barra de Jogos), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (capturas da Barra de Jogos), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 e `AutoGameModeEnabled` = 0 (o botão Xbox, Modo de Jogo) e o plano de energia em uso (o aplicativo executa o próprio `powercfg.exe` do Windows para lê-lo, para definir Alto desempenho e, em Desfazer, para definir o que estava em uso antes; sem administrador). Uma linha de um jogo pode conter várias dessas; ligar ou desfazer uma altera apenas sua própria palavra ou configuração. **Executar como administrador** dá a esse jogo acesso total ao seu PC; o Windows pergunta toda vez que ele inicia, e alguns jogos ou anti-cheats se recusam a executar dessa forma. O que estava lá antes é mantido em `fixes.json` em sua pasta de configurações, com o caminho do .exe de cada jogo que ele alterou (um caminho pode conter seu nome de usuário do Windows); ele permanece em seu PC e nunca está em um relatório ou exportação. **Desfazer** o restaura exatamente. Redefinir ou Desinstalar (Zona de Perigo) os coloca todos de volta primeiro. |
| **Caches de shader** | Somente quando você pressiona **Limpar caches de shader…** em um relatório e confirma: ele esvazia os caches de shader dos drivers de vídeo em `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) e `C:\ProgramData\NVIDIA Corporation\NV_Cache`, e o cache de shader do Steam do jogo. |

**Linux**

| | |
|---|---|
| **Reads** | O que o Linux publica sobre a execução de programas em `/proc` (o mesmo lugar que o `top` lê), os arquivos de log e crash dos jogos que você observa (para jogos executados via Proton ou Wine, dentro do próprio prefixo do jogo), o log do sistema via `journalctl` (crashes, o driver de gráficos, falta de memória, erros de hardware e de disco) e leituras de hardware de `/sys`, `df` e, em placas NVIDIA, `nvidia-smi`. |
| **Writes** | Tudo em uma pasta, `~/aGolden/aGoldenDiagnose`: seus relatórios e logs em `Files` (ou `~/Documents/aGoldenDiagnose`, se uma versão anterior já os mantinha lá), suas configurações em `Settings` (movidas para lá a partir de `~/.config/aGoldenDiagnose`) e um relatório que você exporta como um .zip, ou um relatório de falha que você salva como um .txt, em `Exports` ao lado dos relatórios (ou `~/Downloads/aGoldenDiagnose` enquanto ainda houver arquivos lá). Quando você pressiona **Update** ou **Force update**, ele baixa o novo AppImage e o coloca no lugar do antigo. Se você usar a opção de lançamento do Steam (abaixo): o script `~/aGolden/aGoldenDiagnose/agd-run.sh` e alguns arquivos pequenos por jogo executado em `~/aGolden/aGoldenDiagnose/runs`, excluídos após a criação do relatório (ou após 7 dias). Enquanto **Watch my PC** estiver ligado, ele também mantém seus últimos dois minutos de leituras (uso e temperaturas do processador, placa de vídeo e memória, e até 5 nomes de programas mais ocupados) em `last-readings.json` em sua pasta de configurações; desligar **Watch my PC** exclui esse arquivo. Nada mais. |
| **Alterações no sistema** | Nenhum, a menos que você ative **Start when I sign in** ou **Keep alive**, que colocam um arquivo pequeno, `~/.config/autostart/aGoldenDiagnose.desktop`, em sua própria pasta de inicialização, ou **Show in the applications menu**, que coloca um em `~/.local/share/applications`. Desativá-los os exclui. Com **Keep alive** ligado, seu helper reinicia o aplicativo se o aplicativo for encerrado. |
| **Administrator rights** | Nunca necessários. Apenas o botão opcional **Deep check (asks for your password)**, quando você o pressiona, executa `smartctl` através do prompt de senha do seu sistema (`pkexec`) para ler a saúde de cada disco. Ele apenas lê. |
| **Game files** | Nunca alterados. Ele não se anexa a jogos (sem ptrace), não lê sua memória e não toca em seu anti-cheat. **Verify the game's files** apenas pede ao Steam para verificá-los. |
| **Shader caches** | Apenas quando você pressiona **Clear shader caches…** em um relatório e confirma: ele esvazia `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` e o cache de shader do Steam do jogo. |

Linux não permite que um programa externo veja como um jogo terminou, ou se sua janela parou de responder. Por si só, o app reconhece uma falha a partir do que ela deixa para trás: um core dump registrado pelo systemd, um relatório de falha em `/var/crash` (Ubuntu, Mint), uma linha no log do sistema, os próprios arquivos de falha e log do jogo. O botão **Crash dumps…** (Despejos de memória…) não é exibido.

### A opção de lançamento do Steam (Linux, opcional)

Para ter a visão completa, inicie um jogo através de um pequeno script: **Settings → Linux → Copy the launch option** (Configurações → Linux → Copiar a opção de lançamento), então no Steam cole-o em **Properties → General → Launch options** (Propriedades → Geral → Opções de lançamento). Ele se parece com `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Usou a opção de lançamento antes desta versão? Ela estava em `~/.local/share/aGoldenDiagnose`; o app a moveu e deixou um arquivo de duas linhas no local antigo que passa o controle para o novo script, para que seus jogos continuem a iniciar. Cole a nova opção de lançamento uma vez (Configurações a mostra), então aquele arquivo antigo pode ser removido.

- O relatório então tem o **código de saída real** do jogo (ou o sinal que o encerrou, como uma falha de segmentação) e **tudo o que o jogo imprimiu** enquanto rodava, o que frequentemente diz o que deu errado.
- Jogos iniciados desta forma são monitorados mesmo quando **Watch games from my launchers by themselves** (Assistir jogos dos meus launchers sozinhos) está desligado.
- Se o aGoldenDiagnose foi fechado enquanto o jogo rodava, o relatório é gerado na próxima vez que ele for aberto.
- Opcional: **Proton's own log** (Log próprio do Proton) (desligado até você ativá-lo) pede ao Proton para escrever seu log detalhado para essas execuções e o adiciona ao relatório. Pode diminuir a velocidade de um jogo e crescer bastante.
- O script é um arquivo de texto simples que você pode ler: ele inicia o jogo exatamente como o Steam pediu, anota quando ele começou e terminou e seu código de saída, e salva o que o jogo imprimiu. Ele não inicia nada mais e não envia nada para lugar nenhum. Para parar de usá-lo, exclua a opção de lançamento no Steam.

## O que ele envia pela internet

Por si só: nada. Não há conta, nem rastreamento e nem "telefone para casa". Nada é carregado da internet quando ele é aberto: o corretor ortográfico do Windows está desligado, então nenhum dicionário de ortografia é baixado.

**Versões anteriores se conectavam à internet sozinhas.** As versões 1.73 e anteriores verificavam esta página em busca de uma nova versão por conta própria, cerca de um segundo após a abertura (e novamente após você retornar ao aplicativo após 30 minutos) e, no Windows, baixavam um dicionário de ortografia do Google quando abriam. Nada era instalado e nenhuma informação sobre você ou seu PC era enviada além do que qualquer solicitação web mostra (seu endereço IP e, para o GitHub, o nome do aplicativo), mas isso acontecia sem que você solicitasse. A versão 1.75 corrige ambos os problemas, e esses downloads mais antigos foram removidos da página de Releases (o código deles permanece no histórico deste repositório).

Ele se conecta à internet apenas para estes, e somente quando o recurso correspondente é usado:

- **Verificar atualizações** (somente quando você pressiona, ou cada vez que o app abre se você ativar **Verificar atualizações ao abrir o app**, desativado por padrão) consulta a página de Releases deste repositório para a versão mais recente. **Atualizar** primeiro mostra as notas da versão, data, tamanho e SHA-256, e a baixa de lá somente se você pressionar **Concordar e atualizar** (o GitHub vê seu endereço IP, como em qualquer download). **Forçar atualização** (Configurações → Atualizações, após pressioná-lo uma segunda vez) faz o mesmo com a versão mais recente mesmo que você já a tenha. Ele nunca atualiza sozinho, e **Configurações → Me avisar quando uma atualização estiver disponível** desativa o aviso quando uma nova versão é lançada.
- **Monitorar minha internet** (desativado por padrão) envia um ping para seu roteador, `1.1.1.1` e `8.8.8.8` e consulta `example.com`, para verificar se sua conexão está funcionando.
- **Os botões de pesquisa** em um relatório abrem uma pesquisa na web em seu navegador (Brave Search), incluindo a linha **Patches e mods de correção da comunidade**, que pesquisa no Nexus Mods, GitHub, ModDB e na Oficina Steam por aquele jogo. O app em si não pergunta nada a esses sites e não baixa nenhum mod.
- **Problemas conhecidos e patches** (em um relatório, cada um somente quando você pressiona seu botão) consulta um site sobre aquele jogo específico, pelo seu número Steam, ou pelo seu nome quando não for um jogo Steam. Nada sobre você ou seu PC é enviado. **PCGamingWiki**: `www.pcgamingwiki.com` (sua página para o jogo e a lista das seções dessa página). **Steam: notas do patch**: `api.steampowered.com` (a lista de notícias do jogo). **Linux: ProtonDB e anti-cheat** (somente Linux): `www.protondb.com` (a classificação do jogo) e `raw.githubusercontent.com` (a lista Are We Anti-Cheat Yet, o arquivo inteiro). Apenas títulos e links são mostrados; as páginas abrem em seu navegador.
- **Pesquisar no Steam** (em **Escolher o jogo…** / **Não é o jogo certo?**, somente quando você pressiona) envia o nome do jogo que você digitou para `store.steampowered.com` e lista as correspondências, para que você possa dizer qual programa realmente é. **Pesquisar no PCGamingWiki**, ao lado, envia esse nome para `www.pcgamingwiki.com` e lista suas páginas (um original e seu remaster são páginas separadas). Nada mais é enviado.
- **Capas de jogos das lojas** (Configurações, desativado por padrão) mostra a própria imagem de cada jogo em sua capa na aba Jogos. Jogos do Steam usam a imagem que o Steam já mantém em seu PC primeiro: o app a lê de sua pasta Steam (`appcache\librarycache`), somente enquanto a configuração estiver ativada, e nada é carregado para ela; caso contrário, o app consulta `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (jogos da Epic), `api.gog.com` (jogos da GOG) ou `store.steampowered.com` (qualquer outro jogo, somente quando um jogo Steam tiver exatamente o mesmo nome). Apenas o número ou nome da loja do jogo é enviado, nada sobre você ou seu PC. Uma imagem que você escolhe (clique com o botão direito em uma capa → **Imagem da capa…**) permanece em seu PC e nunca é enviada.
- **Verificar novos patches** (em um relatório, somente quando você pressiona) baixa um arquivo, `fixes.json`, deste repositório através de `raw.githubusercontent.com`. Nada é enviado. O arquivo contém textos, links e os nomes dos patches que o app já tem; ele não pode adicionar uma alteração ao seu PC que o app já não ofereça.
- **Explicar com IA** (opcional; nada aparece até que **Mostrar recursos de IA** esteja ativado, e nada é enviado até que você escolha uma IA e pressione **✨ Explicar**) envia o texto daquele relatório específico apenas para a IA escolhida em **Configurações → IA**, com sua própria chave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Sua lista de modelos é lida de `openrouter.ai/api/v1/models` quando você abre essa escolha (nada sobre você é enviado com ela). **Modelos gratuitos são executados por provedores que podem manter o que você envia ou treinar com ele**; o app diz isso ao lado da escolha, e as **Configurações → Privacidade** da sua conta OpenRouter podem desativar esses provedores.
  - **Outro serviço:** apenas o endereço que você digita (ele deve começar com `https://`, ou `http://` para um serviço em seu próprio PC); o app adiciona `/chat/completions` a ele. Nada é enviado a lugar nenhum até que você digite um.
  - **Neste PC (Ollama):** somente `127.0.0.1`: nada sai do PC.
  - Sua chave é mantida criptografada em seu PC (para sua conta Windows) e vai apenas para o endereço da IA a que pertence. **Testar** envia uma palavra ("Responder com a palavra única OK").
- **Explicar cada relatório individualmente** (opcional, desativado por padrão) faz o mesmo que pressionar **Explicar**, sozinho, na primeira vez que um relatório de falha é aberto: o texto daquele relatório vai para a IA que você configurou (a IA escolhida em Configurações → IA). Relatórios de jogos que foram fechados normalmente são deixados de lado.
- **Perguntar sobre isso** (na aba PC, somente quando você pressiona **✨ Perguntar**) envia sua pergunta, com o que o app encontrou e sugeriu para aquele problema específico (para uma queda de internet: o nome da placa de rede, driver e configurações), para a mesma IA (a escolhida em Configurações → IA, em seu endereço acima). Uma resposta longa pode levar até 3 solicitações para uma pergunta (quando uma resposta atinge o limite de comprimento, o app pede para continuar, no máximo duas vezes); cada solicitação conta em sua própria chave. **Relatar** apenas abre o formulário de issue desta página em seu navegador; nada é postado até que você o poste.
- **Encontrar patches na web** (em um relatório, somente quando você pressiona; requer **Mostrar recursos de IA**, desativado por padrão, e Claude, ou OpenRouter com **Deixar "Encontrar patches" pesquisar na web através do OpenRouter** ativado, também desativado por padrão) envia aquele relatório específico para sua própria IA, que pesquisa na web por patches: o jogo, o erro, o que a página do relatório mostra (os números, coisas para tentar, patches que você ativou e como eles foram, o que mais estava rodando) e, de cada log que o app coletou, cada linha de erro e as últimas 50 linhas (no máximo cerca de 14.000 caracteres de logs). Seu nome de usuário do Windows e o nome do seu PC são substituídos por `*` antes de qualquer coisa ser enviada. Ele vai para `api.anthropic.com` (Claude) ou `openrouter.ai` (OpenRouter) apenas.
- **Temperaturas do LibreHardwareMonitor** (somente se você o executar): o app lê as temperaturas do processador, da memória e da placa-mãe do servidor web do LibreHardwareMonitor em seu PC (`127.0.0.1:8085`), porque o Windows não pode fornecê-las sem um driver. Nada sai do PC, e nada é solicitado enquanto ele não estiver rodando (ele verifica novamente a cada 2 minutos).
- **Leituras do MSI Afterburner** (somente com a opção **Usar leituras de uma ferramenta de monitoramento que já está rodando** ativada; está desativada por padrão, e somente se você executar o MSI Afterburner): o app lê o bloco de leituras que o MSI Afterburner compartilha em seu PC (sua memória compartilhada, somente leitura) e o usa apenas para uma leitura que ele não conseguiu obter sozinho: a carga, a temperatura, a memória de vídeo e a energia da placa de vídeo (é assim que as placas AMD e Intel as obtêm), e a carga e a temperatura do processador. Suas outras leituras (velocidades da ventoinha, voltagens, clocks, taxa de quadros…) são listadas sob o bloco a que pertencem, pelos próprios nomes da ferramenta. Nada sai do PC, nada é iniciado ou instalado, e as configurações do MSI Afterburner não são tocadas. Ideia: B.K.
- **Temperaturas em Celsius, Fahrenheit ou Kelvin**: Configurações → PC e internet → **Mostrar temperaturas em** (Celsius por padrão; o gráfico de temperatura de um relatório permanece em °C).
- **De onde vem uma leitura** é escrito ao lado dela: clique no bloco do Processador, Memória ou Placa de vídeo na aba PC, e cada valor termina com sua fonte (Windows, a própria ferramenta do driver da placa de vídeo, LibreHardwareMonitor ou MSI Afterburner). Uma lista de **Fontes** abaixo mostra cada fonte que tem um valor no momento; com duas ou mais, você clica na que o bloco deve mostrar (mantida nas configurações do app; **Padrão** desfaz isso).

## Verificando por si mesmo

Nada aqui está oculto ou embaralhado: os arquivos nos downloads são estes arquivos, como estão. Você pode abrir o .exe com o 7-Zip, ou executar o AppImage com `--appimage-extract`, e comparar.

- **O código** está em `desktop/` (o aplicativo em si), `web/` (as telas), `desktop/win-reader.js` (a parte que pergunta ao Windows a lista de processos, o log de eventos e o hardware; veja "Como ele se comunica com o Windows" acima) e `desktop/linux-helper.js` (o mesmo para Linux).
- **Verifique o SHA-256 de um download.** As notas de lançamento listam o SHA-256 de cada arquivo (o GitHub também mostra, ao lado de cada arquivo na página de lançamento). No Windows, no PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

No Linux: `sha256sum aGoldenDiagnose.AppImage`. Os dois valores devem ser idênticos.
- **Os downloads são construídos aqui, de forma transparente.** Cada lançamento é feito pelas máquinas do próprio GitHub a partir do código neste repositório: veja a aba **Actions**. As notas de lançamento fornecem o SHA-256 de cada arquivo e um link para a execução que o construiu. Cada lançamento é inicialmente feito como um **rascunho**: seus arquivos são verificados e testados, e somente então é publicado manualmente. O recurso Verificar atualizações do app só vê lançamentos publicados.
- **Cada download carrega uma atestação assinada.** O GitHub assina um registro indicando exatamente qual execução, de qual commit deste repositório, criou cada arquivo. Com a [ferramenta de linha de comando do GitHub](https://cli.github.com) você pode verificar um download por conta própria:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Arquivos:** procure por `aGoldenDiagnose.exe` (Windows), `aGoldenDiagnose.AppImage` (Linux) ou `aGoldenDiagnose-windows.zip` (para extrair o .exe). Se o arquivo foi alterado de alguma forma após ser construído aqui, a verificação falha.
- **Análises de vírus:** quando as notas de lançamento listam links do VirusTotal, `aGoldenDiagnose.exe`, o AppImage e `aGoldenDiagnose-windows.zip` foram enviados para lá logo após serem construídos, e os links mostram o que cerca de 70 mecanismos antivírus pensam sobre eles.
- **Sem servidor de logs, sem upload oculto.** O log do próprio aplicativo permanece no seu PC. Os únicos lugares aos quais ele se conecta são listados acima, em "O que ele envia pela internet".
- **Construa você mesmo no Windows,** com Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

O resultado é `desktop\dist\aGoldenDiagnose.exe`.
- **Compile você mesmo no Linux**, com Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

O resultado é `desktop/dist/aGoldenDiagnose.AppImage`.

## Removendo

**Windows:** a maneira mais simples é **Configurações → Zona de Perigo → Desinstalar**: isso restaura os **Correções que você pode desfazer**, remove o aplicativo da inicialização com o Windows e do Menu Iniciar, exclui suas configurações em `C:\Users\<you>\aGolden\aGoldenDiagnose` e, em seguida, informa onde `aGoldenDiagnose.exe` está para que você possa excluí-lo. Seus relatórios (sua pasta `Files`) permanecem a menos que você marque **Também excluir meus arquivos salvos** na janela pop-up; uma pasta que você escolheu para os relatórios sempre permanece. Manualmente: desligue as correções primeiro (**Desfazer** em um relatório, ou remova os valores listados em **Correções que você pode desfazer** acima), desligue **Iniciar com o Windows** e **Manter ativo** se estiverem ligados, feche-o (clique com o botão direito no ícone ao lado do relógio → Sair), exclua `aGoldenDiagnose.exe` e `C:\Users\<you>\aGolden\aGoldenDiagnose` (ou desinstale-o de [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Configurações → Zona de Perigo → Desinstalar** exclui suas configurações em `~/aGolden/aGoldenDiagnose` e suas entradas de inicialização automática e menu, e informa onde o AppImage está; seus relatórios permanecem a menos que você marque a caixa. Manualmente: desligue **Iniciar quando eu fizer login**, **Manter ativo** e **Mostrar no menu de aplicativos** se você os tiver ativado, remova a opção de inicialização de seus jogos no Steam se você a usou, feche-o a partir de seu ícone na bandeja do sistema, exclua o AppImage e `~/aGolden/aGoldenDiagnose` (e `~/.local/share/aGoldenDiagnose/agd-run.sh`, se ainda estiver lá de uma versão mais antiga).

## Notas

- **Sem sincronização nesta cópia.** Esta cópia não tem sincronização e nenhuma forma de fazer login em um servidor de sincronização. Versões até 1.118 mostravam uma opção **Usar Claude através do meu servidor de sincronização** em Configurações por engano; ela nunca fez nada aqui (nada foi enviado), e esta página descreveu incorretamente a sincronização até 1º de dezembro de 2026.
- Windows 10 e 11, 64-bit. Linux, 64-bit, com systemd (a maioria das distribuições) para a leitura dos logs do sistema.
- A leitura da temperatura e do consumo de energia da placa de vídeo requer uma placa NVIDIA no Windows, ou o MSI Afterburner rodando com a opção ativada (qualquer placa); no Linux, também funciona em placas AMD. O restante funciona em qualquer configuração.
- Ocultar seus nomes ao exportar substitui seu nome de usuário, o nome da sua pasta pessoal e o nome do seu PC onde quer que apareçam (nomes com menos de 3 letras são deixados intactos, pois poderiam corresponder a palavras comuns). Outras coisas que um jogo grava em seus próprios logs, como um nome de jogador no jogo, permanecem como estão: revise o .zip antes de enviá-lo se isso for importante para você.
- O ícone da bandeja no Linux precisa de um ambiente de desktop que mostre ícones na bandeja (KDE, Cinnamon, Xfce fazem; GNOME precisa da extensão AppIndicator).
- **Steam Deck:** use-o no Modo Desktop. No Modo Jogo não há bandeja e nenhuma janela para alternar; a opção de lançamento do Steam ainda grava cada execução, e o relatório é gerado na próxima vez que você abrir o aplicativo no Modo Desktop.
- **Steam instalado como um Flatpak:** O Steam não consegue ver o script da opção de lançamento até que você o permita uma vez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Uso de gráficos por jogo: placas NVIDIA através de `nvidia-smi`; placas AMD e Intel através dos contadores por programa do próprio kernel (nenhuma ferramenta extra necessária).
- Este é um projeto pessoal, fornecido como está, sem garantia. Não é afiliado a nenhum fabricante de jogos, launchers ou hardware.
- Encontrou um problema? Abra uma issue neste repositório (o formulário lembra você de não incluir detalhes pessoais). Encontrou um problema de segurança? Por favor, relate-o em particular, conforme explicado em [SECURITY.md](.github/SECURITY.md).

## O que mudou

Toda versão e todas as mudanças nela estão no [changelog](CHANGELOG.md). Cada lançamento também lista os arquivos que foram modificados e links para as diferenças exatas.

## Licença

MIT: veja [LICENSE](LICENSE).
