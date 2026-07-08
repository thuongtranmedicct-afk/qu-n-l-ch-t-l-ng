import { Criterion } from '../types';

/**
 * Export criteria data to Excel compatible CSV format with UTF-8 BOM.
 */
export function exportToCSV(criteria: Criterion[]) {
  const headers = [
    'Mã tiêu chí',
    'Phần',
    'Tên tiêu chí chất lượng',
    'Khoa phòng phụ trách',
    'Mức độ đích',
    'Mức tự đánh giá',
    'Trạng thái thực hiện',
    'Thời hạn hoàn thành',
    'Người phụ trách',
    'Kế hoạch cải tiến chất lượng',
    'Số lượng minh chứng'
  ];

  const rows = criteria.map(c => [
    c.code,
    c.sectionName,
    `"${c.name.replace(/"/g, '""')}"`,
    `"${c.department.replace(/"/g, '""')}"`,
    c.targetLevel,
    c.currentLevel,
    c.status,
    c.deadline,
    `"${c.evaluator.replace(/"/g, '""')}"`,
    `"${c.improvementPlan.replace(/"/g, '""')}"`,
    c.evidence.length
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  
  // Create Blob with UTF-8 BOM to display Vietnamese characters correctly in Excel
  const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], {
    type: 'text/csv;charset=utf-8;'
  });

  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `Bao_cao_Chat_luong_Benh_vien_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Open a beautifully formatted print window to export/print a premium PDF report
 */
export function exportToPDF(criteria: Criterion[], hospitalName: string) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Vui lòng cho phép hiển thị popup để thực hiện xuất bản PDF.');
    return;
  }

  const dateStr = new Date().toLocaleDateString('vi-VN');
  
  // Calculate statistics
  const total = criteria.length;
  const completed = criteria.filter(c => c.status === 'Đã hoàn thành').length;
  const inProgress = criteria.filter(c => c.status === 'Đang thực hiện').length;
  const totalScore = criteria.reduce((sum, c) => sum + c.currentLevel, 0);
  const avgScore = total > 0 ? (totalScore / total).toFixed(2) : '0.00';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Báo cáo Chất lượng Bệnh viện - ${hospitalName}</title>
      <style>
        body {
          font-family: Arial, Helvetica, sans-serif;
          color: #333;
          line-height: 1.4;
          padding: 20px;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 2px solid #2e7d32;
          padding-bottom: 10px;
        }
        .header h1 {
          font-size: 18px;
          text-transform: uppercase;
          margin: 5px 0;
          color: #1b5e20;
        }
        .header h2 {
          font-size: 14px;
          margin: 5px 0;
          font-weight: normal;
        }
        .meta-info {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          margin-bottom: 20px;
          background: #f5f5f5;
          padding: 10px;
          border-radius: 4px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }
        .stat-card {
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 10px;
          text-align: center;
        }
        .stat-card .value {
          font-size: 20px;
          font-weight: bold;
          color: #2e7d32;
        }
        .stat-card .label {
          font-size: 10px;
          color: #666;
          text-transform: uppercase;
          margin-top: 5px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11px;
          margin-bottom: 40px;
        }
        th {
          background-color: #2e7d32;
          color: white;
          padding: 8px;
          text-align: left;
          font-weight: bold;
        }
        td {
          border: 1px solid #ddd;
          padding: 8px;
        }
        tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        .text-center {
          text-align: center;
        }
        .badge {
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 9px;
          font-weight: bold;
        }
        .badge-completed {
          background-color: #e8f5e9;
          color: #2e7d32;
        }
        .badge-progress {
          background-color: #e3f2fd;
          color: #1565c0;
        }
        .badge-notstarted {
          background-color: #ffebee;
          color: #c62828;
        }
        .footer-signature {
          margin-top: 50px;
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          padding: 0 40px;
        }
        .signature-box {
          text-align: center;
          width: 200px;
        }
        .signature-box .title {
          font-weight: bold;
          margin-bottom: 60px;
        }
        @media print {
          body { padding: 0; }
          .no-print { display: none; }
          table { page-break-inside: auto; }
          tr { page-break-inside: avoid; page-break-after: auto; }
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="text-align: right; margin-bottom: 20px;">
        <button onclick="window.print();" style="padding: 10px 20px; background-color: #2e7d32; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
          Bắt đầu In / Xuất PDF
        </button>
      </div>

      <div class="header">
        <h1>SỞ Y TẾ THÀNH PHỐ CẦN THƠ</h1>
        <h1>${hospitalName}</h1>
        <h2 style="font-weight: bold; margin-top: 15px; font-size: 16px;">BÁO CÁO TỔNG HỢP TIẾN ĐỘ TỰ ĐÁNH GIÁ CHẤT LƯỢNG BỆNH VIỆN</h2>
        <h2>(Theo Bộ tiêu chí chất lượng bệnh viện Việt Nam của Bộ Y tế)</h2>
      </div>

      <div class="meta-info">
        <div><strong>Ngày xuất báo cáo:</strong> ${dateStr}</div>
        <div><strong>Người lập báo cáo:</strong> Hội đồng Quản lý chất lượng</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="value">${total}</div>
          <div class="label">Tổng số tiêu chí</div>
        </div>
        <div class="stat-card">
          <div class="value">${completed}</div>
          <div class="label">Đã hoàn thành</div>
        </div>
        <div class="stat-card">
          <div class="value">${inProgress}</div>
          <div class="label">Đang triển khai</div>
        </div>
        <div class="stat-card">
          <div class="value">${avgScore}</div>
          <div class="label">Điểm đánh giá trung bình</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th class="text-center" style="width: 5%;">Mã</th>
            <th style="width: 35%;">Tiêu chí Chất lượng</th>
            <th style="width: 15%;">Khoa phòng phụ trách</th>
            <th class="text-center" style="width: 8%;">Mức Đích</th>
            <th class="text-center" style="width: 8%;">Mức Đạt</th>
            <th style="width: 12%;">Trạng thái</th>
            <th style="width: 17%;">Kế hoạch cải tiến</th>
          </tr>
        </thead>
        <tbody>
          ${criteria.map(c => `
            <tr>
              <td class="text-center" style="font-weight: bold;">${c.code}</td>
              <td style="font-weight: bold;">${c.name}</td>
              <td>${c.department}</td>
              <td class="text-center">${c.targetLevel}</td>
              <td class="text-center" style="font-weight: bold; color: ${c.currentLevel >= c.targetLevel ? '#2e7d32' : '#c62828'};">${c.currentLevel}</td>
              <td>
                <span class="badge ${
                  c.status === 'Đã hoàn thành' ? 'badge-completed' :
                  c.status === 'Đang thực hiện' ? 'badge-progress' : 'badge-notstarted'
                }">${c.status}</span>
              </td>
              <td style="font-size: 10px; color: #555;">${c.improvementPlan || '<i>Chưa có kế hoạch chi tiết</i>'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="footer-signature">
        <div class="signature-box">
          <div class="title">NGƯỜI LẬP BÁO CÁO</div>
          <div><i>(Ký và ghi rõ họ tên)</i></div>
        </div>
        <div class="signature-box">
          <div class="title">CHỦ TỊCH HỘI ĐỒNG QLCL</div>
          <div><i>(Ký tên và đóng dấu)</i></div>
        </div>
      </div>

      <script>
        // Auto trigger print dialogue
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 300);
        }
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
