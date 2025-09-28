
export interface SearchResultItem {
    similarity: number;
    speaker: string;
    text: string;
    timestamp: [number, number];
}

export interface QueryResult {
    query: string;
    results: SearchResultItem[];
    uuid: string;
}

export interface UploadResponse {
    uuid: string;
}
