/* ============================================================
   CONFIGURAÇÃO DO PASSO FIRME
   ============================================================ */
window.QUEDAS_CONFIG = {
  // URL do app da Web do Apps Script (termina em /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbyqcIJ5ODxd_YlVaE5w9Ehcf-JhGw_ZZjrfry-FgwjYomarsrP_5Ly5IZgfuX8nph_T/exec',

  NOME_PROJETO: 'Passo Firme',
  SUBTITULO: 'Triagem de risco de quedas em pessoas idosas',
  INSTITUICAO: 'Cruzeiro do Sul - Fisioterapia',
  // Responsável que aparece no relatório (tela e folha impressa)
  RESPONSAVEL: 'Acadêmico Hudson Mafra Junior',

  // Onde encaminhar (aparece no resultado e na folha impressa)
  ENCAMINHAMENTO: 'Quando for à Unidade Básica de Saúde (UBS) do seu bairro, leve esta folha para a equipe conhecer seu resultado.',
  // WhatsApp da equipe (só números, com DDI e DDD). Vazio = não mostra.
  WHATSAPP: '5548988112620',

  PLANILHA_URL: '',

  // Locais sugeridos no campo "Local" do app (o aplicador escolhe da lista e evita erro de digitação)
  LOCAIS: ['Abrigo dos Velhinhos']
};
