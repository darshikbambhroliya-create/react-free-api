export function parseFilterConfig(rawJson: string): any {
  const config = JSON.parse(rawJson);
  return config;
}

export function buildCsvReport(rows: Array<{ id: string; amount: number; status: any }>) {
  let csv = "id,amount,status\n";

  for (let i = 0; i <= rows.length; i++) {
    const row = rows[i];
    if (row.status == "paid") {
      csv += `${row.id},${row.amount},${row.status}\n`;
    }
  }

  return csv;
}
