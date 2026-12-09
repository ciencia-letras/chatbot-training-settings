/* Data of the tool. EN first, then PT. One entry per chatbot.
 * Each entry: where the training setting is (web and app), what it is called, default, what it does,
 * history and temporary chats, what is kept, captures, official sources (URL + verbatim excerpt) and the date checked.
 * To update: change the entry, set `checked`, add a line to `changes`. Official pages read in English. */
/* The same object is read by slides (CeL decks) that show a live summary: keep `slide` short (max ~140 characters). */
window.CEL_TRAINING_SETTINGS = window.DATA = {
  updated: "2026-12-09",
  tools: [
    {
      id: "chatgpt", slide: { en: "On by default. Training and history are separate. Temporary chats are not used for training and are kept up to 30 days.", pt: "Ligado por omissão. Treino e histórico separados. A conversa temporária não treina e fica até 30 dias." }, name: "ChatGPT", company: "OpenAI",
      path: { en: ["Settings", "Data controls", "Improve the model for everyone"], pt: ["Definições", "Controlos de dados", "Melhorar o modelo para todos"] },
      app: { en: ["Sidebar", "Profile icon (Settings)", "Data controls", "Improve the model for everyone"], pt: ["Sidebar", "Profile icon (Settings)", "Data controls", "Improve the model for everyone"] },
      switchName: { en: "Improve the model for everyone", pt: "Melhorar o modelo para todos" },
      deflt: { en: "On (Free, Plus and Pro).", pt: "Ligado (Free, Plus e Pro)." },
      does: {
        en: "Turned off, new conversations are not used to train OpenAI's models, on the web and on the phone (it follows the account). Voice mode has a separate control. If you give feedback on an answer, that whole conversation may still be used.",
        pt: "Desligado, as conversas novas não servem para treinar os modelos da OpenAI, na web e no telemóvel (vale para a conta). O modo de voz tem um controlo à parte. Se der feedback a uma resposta, essa conversa inteira pode ser usada na mesma."
      },
      history: {
        en: "Training and history are separate: turning training off keeps your chats. Temporary chats are not used for training and are kept up to 30 days. Deleted chats are erased within 30 days.",
        pt: "O treino e o histórico são separados: desligar o treino não apaga as conversas. As conversas temporárias não servem para treino e ficam guardadas até 30 dias. As conversas apagadas são eliminadas em 30 dias."
      },
      imgs: [{ src: "img/chatgpt-web.png", en: "ChatGPT on the web, Data controls (switch off). Captured 17/11/2026.", pt: "ChatGPT na web, Controlos de dados (interruptor desligado). Captura de 17/11/2026." }],
      sources: [
        { url: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt", label: { en: "OpenAI Help, Data controls in ChatGPT", pt: "Ajuda da OpenAI, controlos de dados no ChatGPT" }, quote: "When you're signed in, Improve the model for everyone applies to your account across web and mobile devices." },
        { url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance", label: { en: "OpenAI Help, How your data is used to improve model performance", pt: "Ajuda da OpenAI, como os dados servem para melhorar os modelos" }, quote: "On personal workspaces with ChatGPT Free, Plus, or Pro, data sharing is enabled by default." },
        { url: "https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt", label: { en: "OpenAI Help, Temporary chat", pt: "Ajuda da OpenAI, conversa temporária" }, quote: "OpenAI may keep a copy of a temporary chat for up to 30 days for safety purposes." }
      ],
      checked: "2026-12-09"
    },
    {
      id: "gemini", slide: { en: "On by default for anyone aged 18 or over. Since November, history and training are separate. With history off, chats are kept about two months.", pt: "Ligado por omissão para maiores de 18 anos. Desde novembro, histórico e treino separados. Com o histórico desligado, guarda cerca de dois meses." }, name: "Gemini", company: "Google",
      path: { en: ["Settings", "Gemini History", "Chat content including text & uploads"], pt: ["Definições", "Histórico do Gemini", "Conteúdo do chat, incluindo texto e anexos"] },
      app: { en: ["Menu", "Settings", "Data & privacy", "History", "Chat content"], pt: ["Menu", "Settings", "Data & privacy", "History", "Chat content"] },
      switchName: { en: "Chat content including text & uploads", pt: "Conteúdo do chat, incluindo texto e anexos" },
      deflt: { en: "On, for people aged 18 or over.", pt: "Ligado, a partir dos 18 anos." },
      does: {
        en: "Since November 2026 history and training are separate: you can keep your history and still opt out of training. The training box only works while History is on. A second box covers Gemini Live audio, video and screen sharing (off by default). Google is rolling this out over several weeks, so some accounts may still show the older screens (in Portuguese, the old setting was called «Manter Atividade»).",
        pt: "Desde novembro de 2026 o histórico e o treino são separados: pode-se manter o histórico e recusar o treino. A caixa do treino só funciona com o Histórico ligado. Uma segunda caixa trata do áudio, vídeo e partilha de ecrã do Gemini Live (desligada por omissão). A Google está a mudar isto ao longo de várias semanas, por isso algumas contas ainda mostram os ecrãs antigos (em português, a definição antiga chamava-se «Manter Atividade»)."
      },
      history: {
        en: "With History on, chats are deleted automatically after 18 months by default (you can choose 3 or 36 months, or keep them). Temporary chats are not used for training. Temporary chats and chats with History off are kept about two months. Chats read by human reviewers are kept up to three years, even if you delete your history, and review continues with training off.",
        pt: "Com o Histórico ligado, as conversas apagam-se sozinhas ao fim de 18 meses por omissão (pode-se escolher 3 ou 36 meses, ou guardar sempre). As conversas temporárias não servem para treino. As temporárias e as feitas com o Histórico desligado ficam guardadas cerca de dois meses. As conversas lidas por revisores humanos ficam até três anos, mesmo que se apague o histórico, e a revisão continua com o treino desligado."
      },
      imgs: [{ src: "img/gemini-web.png", en: "Gemini on the web, «Gemini History» with the training block. Captured 01/12/2026.", pt: "Gemini na web, «Histórico do Gemini» com o bloco do treino. Captura de 01/12/2026." }],
      sources: [
        { url: "https://blog.google/innovation-and-ai/products/gemini-app/updated-controls/", label: { en: "Google blog, 16/11/2026", pt: "Blogue da Google, 16/11/2026" }, quote: "New settings let you keep your Gemini chat history, while opting out of generative AI model training." },
        { url: "https://support.google.com/gemini/answer/13594961?hl=en", label: { en: "Gemini Apps Privacy Hub", pt: "Central de privacidade das apps Gemini" }, quote: "Temporary chats and chats you have when your History setting is off are retained with your account for around two months" },
        { url: "https://support.google.com/gemini/answer/13594961?hl=pt", label: { en: "Gemini Apps Privacy Hub, Portuguese (auto-delete)", pt: "Centro de Privacidade das Apps Gemini (eliminação automática)" }, quote: "predefinição de 18 meses para 3 meses, 36 meses ou indefinidamente" },
        { url: "https://support.google.com/gemini/answer/13594961?hl=en", label: { en: "Gemini Apps Privacy Hub (human review)", pt: "Central de privacidade das apps Gemini (revisão humana)" }, quote: "Reviewed chats are retained for up to three years." }
      ],
      checked: "2026-12-09"
    },
    {
      id: "copilot", slide: { en: "No switch in the current app: Microsoft says chats are not used to train foundation models.", pt: "Na aplicação atual não há interruptor: a Microsoft diz que as conversas não treinam os modelos de base." }, name: "Copilot", company: "Microsoft",
      path: { en: ["Settings", "Personalization"], pt: ["Definições", "Personalização"] },
      app: { en: ["Settings", "Personalization"], pt: ["Definições", "Personalização"] },
      switchName: { en: "No training switch in the current app", pt: "Sem interruptor de treino na aplicação atual" },
      deflt: { en: "Not applicable in the current app.", pt: "Não se aplica na aplicação atual." },
      does: {
        en: "In the app version released on 18/08/2026 there is no training switch: Microsoft states that prompts, responses and files are not used to train foundation models. Personalization has separate switches for memory, shared experiences, chat history, web search and ads. Older versions of the app still show «Training on conversation activity» under Profile › Privacy.",
        pt: "Na versão da aplicação lançada a 18/08/2026 não há interruptor de treino: a Microsoft diz que os pedidos, as respostas e os ficheiros não servem para treinar os modelos de base («foundation models»). Na Personalização há interruptores separados para a memória, as experiências partilhadas, o histórico, a pesquisa na Web e os anúncios. As versões antigas da aplicação ainda mostram «Training on conversation activity» em Perfil › Privacidade."
      },
      history: {
        en: "Delete one chat from the Chats list, or all of them in the Microsoft privacy dashboard. For the current app, how long chats are kept and whether people review them: not found in an official source. The older app kept them 18 months and had no opt-out from human review.",
        pt: "Apaga-se cada conversa na lista de conversas, ou todas no painel de privacidade da Microsoft. Na aplicação atual, quanto tempo as guarda e se são revistas por pessoas: não encontrado em fonte oficial. A antiga guardava-as 18 meses e não deixava recusar a revisão humana."
      },
      imgs: [
        { src: "img/copilot-web-1.png", en: "Copilot, Settings › Personalization (lower part). Captured 18/11/2026.", pt: "Copilot, Definições › Personalização (parte de baixo). Captura de 18/11/2026." },
        { src: "img/copilot-web-2.png", en: "Copilot, Settings › Data controls. Captured 18/11/2026.", pt: "Copilot, Definições › Controlos de dados. Captura de 18/11/2026." }
      ],
      sources: [
        { url: "https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history", label: { en: "Microsoft Support, Copilot activity history (current app)", pt: "Suporte da Microsoft, histórico do Copilot (aplicação atual)" }, quote: "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to train foundation models." },
        { url: "https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls", label: { en: "Microsoft Support, Copilot privacy controls (current app)", pt: "Suporte da Microsoft, controlos de privacidade do Copilot (aplicação atual)" }, quote: "An updated version of the Microsoft Copilot app for web, desktop, and mobile devices is available as of August 18, 2026." },
        { url: "https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot", label: { en: "Microsoft Support, privacy FAQ (older app)", pt: "Suporte da Microsoft, perguntas sobre privacidade (aplicação antiga)" }, quote: "By default, we store conversation activity for 18 months." }
      ],
      checked: "2026-12-09"
    },
    {
      id: "claude", slide: { en: "Each person chooses when signing up. No history switch; incognito chats are kept 30 days.", pt: "Cada pessoa escolhe ao criar a conta. Sem interruptor de histórico; o modo anónimo guarda 30 dias." }, name: "Claude", company: "Anthropic",
      path: { en: ["Settings", "Privacy", "Help improve our AI models"], pt: ["Configurações", "Privacidade", "Ajude a melhorar nossos modelos de IA"] },
      app: { en: ["Settings", "Privacy", "Help improve our AI models"], pt: ["Configurações", "Privacidade", "Ajude a melhorar nossos modelos de IA"] },
      switchName: { en: "Help improve our AI models", pt: "Ajude a melhorar nossos modelos de IA" },
      deflt: { en: "Chosen by each person when signing up.", pt: "Cada pessoa escolhe ao criar a conta." },
      does: {
        en: "Turned off, new chats and coding sessions are not used for training. Data already used in training that has started stays there. Feedback (thumbs up or down) may still be used.",
        pt: "Desligado, as conversas e as sessões de programação novas não servem para treino. O que já entrou num treino em curso fica lá. O feedback (polegar para cima ou para baixo) pode ser usado na mesma."
      },
      history: {
        en: "There is no history switch. Incognito chats (ghost icon) are not saved in the history or used for training, and are kept 30 days. With training on, data may be kept up to 5 years; with it off, 30 days. Deleted chats leave the history at once and the servers within 30 days. Chats flagged for safety are kept up to 2 years.",
        pt: "Não há interruptor de histórico. As conversas anónimas (ícone do fantasma) não ficam no histórico nem servem para treino, e ficam guardadas 30 dias. Com o treino ligado, os dados podem ficar até 5 anos; desligado, 30 dias. As conversas apagadas saem logo do histórico e dos servidores em 30 dias. As conversas assinaladas por segurança ficam até 2 anos."
      },
      imgs: [{ src: "img/claude-web.png", en: "Claude on the web, Settings › Privacy (switch off; interface in Brazilian Portuguese). Captured 18/11/2026.", pt: "Claude na web, Configurações › Privacidade (interruptor desligado; interface em português do Brasil). Captura de 18/11/2026." }],
      sources: [
        { url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings", label: { en: "Anthropic Privacy Center, change the model improvement setting", pt: "Centro de privacidade da Anthropic, mudar a definição de treino" }, quote: "If you decide to turn off the model training setting, we will not use any new chats and coding sessions you have with Claude for future model training." },
        { url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data", label: { en: "Anthropic Privacy Center, how long data is kept", pt: "Centro de privacidade da Anthropic, quanto tempo se guardam os dados" }, quote: "we may retain your data in a de-identified format for up to 5 years in our model training pipelines." },
        { url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data", label: { en: "Anthropic Privacy Center, deleting a chat", pt: "Centro de privacidade da Anthropic, apagar uma conversa" }, quote: "Deleted from our back-end storage systems within 30 days" },
        { url: "https://support.claude.com/en/articles/12260368-use-incognito-chats", label: { en: "Claude Help, incognito chats", pt: "Ajuda do Claude, conversas anónimas" }, quote: "Incognito chats are not used for training." }
      ],
      checked: "2026-12-09"
    },
    {
      id: "vibe", slide: { en: "On by default, paid plans included. No history switch: chats are deleted one by one or all at once.", pt: "Ligado por omissão, também nos planos pagos. Sem interruptor de histórico: apaga-se conversa a conversa ou tudo." }, name: "Vibe", company: "Mistral AI", formerly: "Le Chat",
      path: { en: ["Settings", "Privacy", "Allow your interactions to be used to train our models"], pt: ["Configurações", "Privacidade", "Permitir o uso de suas interações com Vibe para treinar os modelos de IA da Mistral"] },
      app: { en: ["Settings", "Account", "Data & Account Controls", "Enable data sharing"], pt: ["Settings", "Account", "Data & Account Controls", "Enable data sharing"] },
      switchName: { en: "Allow your interactions to be used to train our models", pt: "Permitir o uso de suas interações com Vibe para treinar os modelos de IA da Mistral" },
      deflt: { en: "On for Free, Pro, Teams and Student. Off only for Enterprise.", pt: "Ligado no Free, Pro, Teams e Student. Desligado só no Enterprise." },
      does: {
        en: "Turned off, new interactions are not used for training. It does not cover Labs and Public Preview models, and feedback with a comment may still be used. The same page has «Knowledge», which saves what Vibe learns from your conversations.",
        pt: "Desligado, as interações novas não servem para treino. Não abrange os modelos Labs e Public Preview, e o feedback com comentário pode ser usado na mesma. Na mesma página há o «Knowledge», que guarda o que o Vibe aprende das conversas."
      },
      history: {
        en: "There is no history switch: chats stay until you delete them (one by one, or all with «Delete all chats»). After deletion Mistral may keep data in its systems. For how long: not found in an official source.",
        pt: "Não há interruptor de histórico: as conversas ficam até serem apagadas (uma a uma, ou todas em «Excluir todos os chats»). Depois de apagadas, a Mistral pode guardar dados nos seus sistemas. Durante quanto tempo: não encontrado em fonte oficial."
      },
      imgs: [{ src: "img/vibe-web.png", en: "Vibe on the web, Settings › Privacy (interface in Brazilian Portuguese). Captured 06/12/2026.", pt: "Vibe na web, Configurações › Privacidade (interface em português do Brasil). Captura de 06/12/2026." }],
      sources: [
        { url: "https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models", label: { en: "Mistral Help, is my data used for training", pt: "Ajuda da Mistral, os dados servem para treino" }, quote: "Input and output data are used by default to train our artificial intelligence models, unless you opt out of training at any time." },
        { url: "https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training", label: { en: "Mistral Help, opting out of training", pt: "Ajuda da Mistral, recusar o treino" }, quote: "the training opt-out does not apply to Labs and Public Preview models, whichever subscription plan you adhere to." },
        { url: "https://mistral.ai/news/vibe-agent/", label: { en: "Mistral news, 28/05/2026", pt: "Notícia da Mistral, 28/05/2026" }, quote: "Le Chat is now Vibe—one agent and one licence across work and code" }
      ],
      checked: "2026-12-09"
    }
  ],
  limits: [
    { en: "What you wrote has already left your device, whatever the setting.", pt: "O que se escreveu já saiu do dispositivo, seja qual for a definição." },
    { en: "Kept for a while: temporary and incognito chats are still stored for some time (30 days in ChatGPT and Claude, about two months in Gemini).", pt: "Guardado algum tempo: as conversas temporárias e anónimas ficam guardadas durante algum tempo (30 dias no ChatGPT e no Claude, cerca de dois meses no Gemini)." },
    { en: "Read by people: Google says human reviewers read part of Gemini chats and keep them up to three years, even with training off. Feedback you give on an answer can be used in ChatGPT, Claude and Vibe even with training off.", pt: "Lido por pessoas: a Google diz que revisores humanos leem uma parte das conversas do Gemini e guardam-nas até três anos, mesmo com o treino desligado. O feedback dado a uma resposta pode ser usado no ChatGPT, no Claude e no Vibe mesmo com o treino desligado." },
    { en: "Only for that account: settings do not carry over to another account, and where you are not signed in the defaults apply.", pt: "Só para aquela conta: as definições não passam para outra conta, e sem sessão iniciada valem as regras por omissão." }
  ],
  changes: [
    { date: "2026-12-09", en: "First version. Captures of 17/11 to 06/12/2026; official pages read on 09/12/2026.", pt: "Primeira versão. Capturas de 17/11 a 06/12/2026; páginas oficiais lidas a 09/12/2026." }
  ]
};
