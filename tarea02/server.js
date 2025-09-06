// server.js
const http = require('http');
const Excel = require('exceljs');

const PORT = 3000;

function generarWorkbookVentas() {
  const workbook = new Excel.Workbook();
  const sheet = workbook.addWorksheet('Ventas');

  // Cabecera
  sheet.addRow(['Producto', 'Cantidad', 'Precio']);

  // 20 filas de ejemplo
  for (let i = 1; i <= 20; i++) {
    const producto = `Producto ${i}`;
    const cantidad = Math.floor(Math.random() * 50) + 1;
    const precio = (Math.random() * 100).toFixed(2);
    sheet.addRow([producto, cantidad, precio]);
  }

  // Ajustes opcionales: ancho de columnas
  sheet.columns = [
    { key: 'producto', width: 30 },
    { key: 'cantidad', width: 12 },
    { key: 'precio', width: 12 }
  ];

  return workbook;
}

const server = http.createServer(async (req, res) => {
  if (req.url === '/reporte') {
    try {
      const workbook = generarWorkbookVentas();

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="reporte_ventas.xlsx"'
      );

      // ExcelJS puede escribir directamente al stream de la respuesta
      await workbook.xlsx.write(res);
      res.end();
    } catch (err) {
      console.error('Error generando Excel:', err);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Error al generar el Excel');
    }
  } else {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Visita http://localhost:3000/reporte para descargar el Excel');
  }
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
