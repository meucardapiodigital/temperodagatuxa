/* =====================================================================
   CARDÁPIO PADRÃO · Tempero da Gatuxa   (sistema Lima Tech)
   Um arquivo só, lido pelo cardápio digital, pelo painel e pelo robô do WhatsApp.
   Depois que o dono salvar qualquer mudança no painel, quem manda é o que ele salvou.
   • Tambaqui e frango: itens e preços do panfleto da loja.
   • tag "Exemplo": item e preço ilustrativos, até a loja mandar o cardápio completo.
   ===================================================================== */
(function (g) {
  const PEIXE = "Baião, Vinagrete, Limão, Farofa", FRANGO = "Baião, Macarrão, Vatapá, Farofa", EX = "Exemplo";
  const i = n => "img/" + n + ".webp";
  g.CARDAPIO = {
    ver: 1,
    secoes: [["tam", "Tambaqui"], ["fra", "Frango"], ["por", "Porções"], ["suc", "Sucos"]],
    pratos: [
      { s: "tam", n: "Banda de Tambaqui Completa", d: "Sem espinha, com baião, vinagrete, limão e farofa", img: i("tambaqui-maior"), tam: [["Menor", 70, PEIXE], ["Maior", 80, PEIXE]] },
      { s: "tam", n: "Banda de Tambaqui Simples", d: "Sem espinha, só o peixe assado", img: i("tambaqui"), tam: [["Menor", 62], ["Maior", 72]] },
      { s: "fra", n: "Frango Completo", d: "Inteiro, com baião, macarrão, vatapá e farofa", img: i("frango"), tam: [["Unidade", 68, FRANGO]] },
      { s: "fra", n: "Frango Simples", d: "Inteiro, só o frango assado", img: i("frango"), p: 58 },
      { s: "fra", n: "Banda de Frango Completa", d: "Meio frango, com acompanhamentos", img: i("frango"), p: 45 },
      { s: "fra", n: "Banda de Frango Simples", d: "Meio frango, só o frango assado", img: i("frango"), p: 35 },
      { s: "por", n: "Baião", d: "Porção", img: i("baiao"), p: 12, tag: EX },
      { s: "por", n: "Vatapá", d: "Porção", img: i("vatapa"), p: 10, tag: EX },
      { s: "por", n: "Vinagrete", d: "Porção", img: i("vinagrete"), p: 6, tag: EX },
      { s: "por", n: "Farofa", d: "Porção", img: i("farofa"), p: 5, tag: EX },
      { s: "suc", n: "Suco Natural", d: "Cupuaçu, maracujá ou taperebá", img: i("sucos"), tag: EX, tam: [["Copo 400 ml", 8], ["Jarra 1 L", 20]], esc: [["Sabor", ["Cupuaçu", "Maracujá", "Taperebá"], 1]] }
    ],
    bebidas: [["Refrigerantes e água (exemplo)", [["Coca-Cola 2 L", 15], ["Guaraná Baré 2 L", 10], ["Refrigerante lata", 6, ["Coca-Cola", "Coca Zero", "Guaraná", "Fanta Laranja"]], ["Água mineral 500 ml", 4]]]],
    sobremesas: [], acomp: [], opcionais: [], adicionais: [], valorAdicional: 0, porcoes: [], valoresPorcao: [5],
    locais: [{ g: "Bairros atendidos", l: [["Santa Etelvina", 5], ["Monte das Oliveiras", 8], ["Lago Azul", 10], ["Novo Israel", 10], ["Colônia Santo Antônio", 12]] }],   /* taxas de EXEMPLO: o dono troca no painel › Dados da loja › Área de entrega e taxas */
    area: false,   /* mapa desligado: liga no painel depois que a loja definir as faixas (o centro já está na Gatuxa, em area.js) */
    config: { whatsapp: "5593981234423", endereco: "Av. 7 de Maio, 755 · Santa Etelvina, Manaus - AM", feriado_hoje: "NÃO", aviso: "", pix: null, taxaDebito: 0, taxaCredito: 0 }
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
