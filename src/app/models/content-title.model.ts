import { Content } from "./interfaces/content.interface";

export class ContentTitle implements Content {
    type: 'TITLE';
    value: string;

    constructor(args: Partial<ContentTitle> = {}) {
        this.type = args.type ?? 'TITLE';
        this.value = args.value ?? '';
    }
}
