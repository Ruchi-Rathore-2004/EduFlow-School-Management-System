import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

export const exportToPDF = (title, columns, data, filename = 'EduFlow_Report.pdf') => {
    try {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.setTextColor(15, 23, 42); // Deep Navy
        doc.text(`EduFlow — ${title}`, 14, 20);

        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text(`Generated on: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 14, 28);

        const tableHeaders = columns.map(col => col.label);
        const tableRows = data.map(row => columns.map(col => {
            const val = row[col.id];
            return val !== undefined && val !== null ? String(val) : '';
        }));

        doc.autoTable({
            startY: 34,
            head: [tableHeaders],
            body: tableRows,
            theme: 'grid',
            headStyles: {
                fillColor: [15, 23, 42],
                textColor: [255, 255, 255],
                fontStyle: 'bold',
            },
            styles: {
                fontSize: 9,
                cellPadding: 3,
            },
        });

        doc.save(filename);
    } catch (err) {
        console.error("PDF Export Error:", err);
    }
};

export const exportToExcel = (data, filename = 'EduFlow_Export.xlsx') => {
    try {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'EduFlow Data');
        XLSX.writeFile(workbook, filename);
    } catch (err) {
        console.error("Excel Export Error:", err);
    }
};
