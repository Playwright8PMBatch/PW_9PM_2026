import * as XLSX from 'xlsx'

export class ExcelReader{
    static readExcel<T>(filepath:string, sheetName:string):T[]{
        const workbook =  XLSX.readFile(filepath);
        const worksheet = workbook.Sheets[sheetName];

        if(!worksheet){
            throw new Error(`Sheet not found; ${sheetName}`);
        }

        const data = XLSX.utils.sheet_to_json<T>(worksheet);
        return data;
    }
}