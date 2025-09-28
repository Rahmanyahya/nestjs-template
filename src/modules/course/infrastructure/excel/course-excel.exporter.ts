import * as ExcelJS from "exceljs";

export class CourseExcelExporter {
  async export(courses: any[]) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Courses");

    sheet.columns = [
      { header: "ID", key: "id" },
      { header: "Title", key: "title" },
      { header: "Description", key: "description" },
    ];

    courses.forEach((c) => sheet.addRow(c));

    const buffer = await workbook.xlsx.writeBuffer();
    return buffer;
  }
}
