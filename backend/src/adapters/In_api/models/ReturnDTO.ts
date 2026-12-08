export interface LinkDTO {
    href: string;
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
}

export class ReturnDTO<T> {
    constructor(
        public readonly body: T,
        public readonly self: LinkDTO,
        public readonly links: Record<string, LinkDTO> = {},
    ) {}
}