import * as fs from 'node:fs';

export class JSONReader{
    static readJSON<T>(filepath:string):T[]{

        const filecontent = fs.readFileSync(filepath, 'utf-8');

        if(!filecontent){
            throw new Error(`file not found; ${filecontent}`);
        }

        const data = JSON.parse(filecontent)
        return data as T[];
    }
}