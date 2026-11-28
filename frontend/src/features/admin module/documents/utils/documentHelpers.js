export const getDocumentCategory = (document) => {
  const name = document.name.toLowerCase();
  const type = document.type.toLowerCase();

  if (type.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg)$/.test(name)) {
    return "Images";
  }
  if (type === "application/pdf" || name.endsWith(".pdf")) return "PDFs";
  if (
    /\.(xls|xlsx|csv)$/.test(name) ||
    /spreadsheet|excel/.test(type)
  ) {
    return "Spreadsheets";
  }
  if (
    /\.(doc|docx|ppt|pptx|txt|rtf)$/.test(name) ||
    type.startsWith("text/")
  ) {
    return "Documents";
  }
  return "Other";
};
