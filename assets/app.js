/* Page text, EN first then PT. Elements with data-t="key" get T[lang][key].
 * The EN/PT buttons in the CeL header set <html lang>; this file follows it and fires "langchange".
 * ?lang=pt in the URL opens the page in Portuguese. */
(function (g) {
  "use strict";
  const T = {
    en: {
      eyebrow: "Ciência e Letras · Lab tool",
      h1: "Where to turn off training in each chatbot",
      lead: "Each chatbot has its own switch to stop your conversations being used to train its models, in a different place and with a different name. Here is where it is, what it does and what it does not do. Personal accounts.",
      stamp: "Last updated",
      sumH: "At a glance", detH: "Tool by tool", limH: "What these settings do not do",
      limLead: "Turning training off is worth doing, but it is not the same as keeping your data private.",
      instH: "Institutional accounts",
      inst: "Accounts provided by an employer or a school (ChatGPT Business or Edu, Microsoft 365 Copilot, Gemini in Google Workspace, Claude for Work) follow the contract signed by the institution. Ask your IT or data protection team what applies.",
      chgH: "Changes", thTool: "Chatbot", thWhere: "Where", thSwitch: "Switch", thHist: "History", thChecked: "Checked",
      where: "Where", called: "Switch", does: "What it does", hist: "History and temporary chats", src: "Official sources", checked: "Checked on", app: "In the mobile app", appTodo: "Phone captures are being prepared.", deflt: "Default", see: "See", pickHint: "Choose a chatbot to see where the switch is, with the capture and the sources.", appNote: "Names as written in the official help page, in English. Phone captures are being prepared.", formerly: "formerly", noSrc: "Official sources being checked.",
      foot: "© Ciência e Letras — Formação Especializada, Lda. See the panel on the right for licence and citation.",
    },
    pt: {
      eyebrow: "Ciência e Letras · Ferramenta do laboratório",
      h1: "Onde desligar o treino em cada chatbot",
      lead: "Cada chatbot tem o seu interruptor para impedir que as conversas sirvam para treinar os modelos, num sítio diferente e com um nome diferente. Aqui está onde fica, o que faz e o que não faz. Contas pessoais.",
      stamp: "Última atualização",
      sumH: "Num relance", detH: "Ferramenta a ferramenta", limH: "O que estas definições não fazem",
      limLead: "Desligar o treino vale a pena, mas não é o mesmo que manter os dados privados.",
      instH: "Contas institucionais",
      inst: "As contas dadas por uma entidade empregadora ou uma escola (ChatGPT Business ou Edu, Microsoft 365 Copilot, Gemini no Google Workspace, Claude for Work) seguem o contrato assinado pela instituição. Pergunte à equipa de informática ou de proteção de dados o que se aplica.",
      chgH: "Alterações", thTool: "Chatbot", thWhere: "Onde", thSwitch: "Interruptor", thHist: "Histórico", thChecked: "Verificado",
      where: "Onde fica", called: "Interruptor", does: "O que faz", hist: "Histórico e conversas temporárias", src: "Fontes oficiais", checked: "Verificado a", app: "Na aplicação do telemóvel", appTodo: "As capturas no telemóvel estão a ser preparadas.", deflt: "Por omissão", see: "Ver", pickHint: "Escolha um chatbot para ver onde fica o interruptor, com a captura e as fontes.", appNote: "Nomes como aparecem na página de ajuda oficial, em inglês. As capturas no telemóvel estão a ser preparadas.", formerly: "antes", noSrc: "Fontes oficiais em verificação.",
      foot: "© Ciência e Letras — Formação Especializada, Lda. Licença e citação no painel à direita.",
    },
  };
  const q = new URLSearchParams(location.search).get("lang");
  try { if (q === "pt" || q === "en") localStorage.setItem("celLang", q); } catch (e) {}
  const lang = () => ((document.documentElement.lang || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
  const t = k => (T[lang()][k] ?? T.en[k] ?? k);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function apply() {
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    document.dispatchEvent(new Event("langchange"));
  }
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("DOMContentLoaded", apply);
  g.PAGE = { T, t, esc, lang };
})(window);
