
import type { QueryResult, UploadResponse } from '../types';

// In a real application, this would be an environment variable
const API_BASE_URL = 'http://localhost:5000';

export async function uploadVideo(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to upload video.' }));
        throw new Error(errorData.error || 'An unknown error occurred during upload.');
    }

    return response.json() as Promise<UploadResponse>;
}

export async function queryTranscript(uuid: string, query: string): Promise<QueryResult> {
    const response = await fetch(`${API_BASE_URL}/query`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uuid, query }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to query transcript.' }));
        throw new Error(errorData.error || 'An unknown error occurred during search.');
    }

    return response.json() as Promise<QueryResult>;
}
