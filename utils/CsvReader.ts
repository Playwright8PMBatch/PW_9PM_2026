import * as fs from 'node:fs';
import {parse} from 'csv-parse/sync'

export class CsvReader{
    static readCsv<T>(filepath:string):T[]{

        const filecontent = fs.readFileSync(filepath, 'utf-8');

        if(!filecontent){
            throw new Error(`file not found; ${filecontent}`);
        }

        const data = parse(filecontent, {
            columns:true,
            trim: true,
            skip_empty_lines:true,
            bom:true,
        })
        return data as T[];
    }
}