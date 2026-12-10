import fs from 'node:fs'

export class STorageStateutils {
    static readonly AUTH_FILE = 'playwright/.auth/user.json';
    static readonly VALIDITY = 24 * 60 * 60 * 1000;

    static isStorageStateValid(): boolean {
        if (!fs.existsSync(this.AUTH_FILE)) {
            return false;
        }

        const file = fs.statSync(this.AUTH_FILE);
        const fileAge = Date.now() - file.mtimeMs;

        return fileAge < this.VALIDITY;
    }
}