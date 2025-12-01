import PDFDocument from "pdfkit";

export function gerarComprovantePDF(dados) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    // Conteúdo do PDF
    doc.fontSize(18).text("Comprovante de Pagamento", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Pagador: ${dados.id_pagador}`);
    doc.text(`Unidade: ${dados.id_unidade}`);
    doc.text(`Data Pagamento: ${dados.data_pagamento}`);
    doc.text(`Ano Referência: ${dados.ano_referencia}`);
    doc.text(`Mês Referência: ${dados.mes_referencia}`);

    doc.moveDown();
    doc.text("Gerado automaticamente pelo sistema.", { align: "center" });

    doc.end();
  });
}
