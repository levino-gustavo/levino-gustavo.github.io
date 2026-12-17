/**
 * Contador "Visitantes do café". Usa um serviço gratuito de contagem (sem cadastro, sem dados pessoais):
 * a cada visita ele soma 1 num número guardado na chave abaixo. Se o serviço sair do ar, o contador some
 * da página (nunca mostramos um número inventado). Para desligar: `enabled: false`.
 * Para trocar de serviço, mude `endpoint` (precisa responder JSON com { value: "123" } em /hit/CHAVE e /get/CHAVE).
 */
export const visitorCounter = {
  enabled: true,
  endpoint: "https://countapi.mileshilliard.com/api/v1",
  key: "levino-gustavo-coffee-time-visitas",
  /** Uma mesma pessoa só é contada de novo depois deste intervalo (recarregar a página não conta). */
  hoursBetweenCounts: 730,
};
