export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

export interface Project {
    id: string;
    domain: string;
    name: string | null;
    scans: ScanHistoryItem[];
    createdAt: string;
    updatedAt: string;
    url: string; // Full URL for scanning
    facebookPageId?: string | null;
    instagramBusinessAccountId?: string | null;
}

export interface ScanHistoryItem {
    id: string;
    url: string;
    type: string;
    status: string;
    startedAt: string;
    completedAt: string | null;
}

export const api = {
    async getProjects(signal?: AbortSignal): Promise<Project[]> {
        const res = await fetch(`${API_URL}/projects`, {
            cache: 'no-store',
            signal
        });
        if (!res.ok) throw new Error('Failed to fetch projects');
        return res.json();
    },

    async createProject(domain: string, name?: string, signal?: AbortSignal): Promise<Project> {
        const res = await fetch(`${API_URL}/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ domain, name }),
            signal
        });
        if (!res.ok) throw new Error('Failed to create project');
        return res.json();
    },

    async getProject(id: string, signal?: AbortSignal): Promise<Project> {
        const res = await fetch(`${API_URL}/projects/${id}`, {
            cache: 'no-store',
            signal
        });
        if (!res.ok) throw new Error('Failed to fetch project');
        return res.json();
    },

    async deleteProject(id: string, signal?: AbortSignal): Promise<void> {
        const res = await fetch(`${API_URL}/projects/${id}`, {
            method: 'DELETE',
            signal
        });
        if (!res.ok) throw new Error('Failed to delete project');
    },

    async getScan(id: string, signal?: AbortSignal): Promise<any> {
        const res = await fetch(`${API_URL}/scan/${id}`, {
            cache: 'no-store',
            signal
        });
        if (!res.ok) throw new Error('Failed to fetch scan');
        return res.json();
    },

    async initScan(url: string, projectId: string, signal?: AbortSignal): Promise<string> {
        const res = await fetch(`${API_URL}/scan/init`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url, projectId }),
            signal
        });
        if (!res.ok) throw new Error('Failed to init scan');
        const data = await res.json();
        return data.scanId;
    },

    async deleteScan(id: string, signal?: AbortSignal): Promise<void> {
        const res = await fetch(`${API_URL}/scan/${id}`, {
            method: 'DELETE',
            signal
        });
        if (!res.ok) throw new Error('Failed to delete scan');
    },

    async clearProjectScans(projectId: string, signal?: AbortSignal): Promise<void> {
        const res = await fetch(`${API_URL}/scan/project/${projectId}`, {
            method: 'DELETE',
            signal
        });
        if (!res.ok) throw new Error('Failed to clear scans');
    },

    async checkTechStack(url: string, projectId?: string, scanId?: string, signal?: AbortSignal): Promise<any> {
        const res = await fetch(`${API_URL}/scan/tech-stack?url=${encodeURIComponent(url)}&projectId=${projectId || ''}&scanId=${scanId || ''}`, {
            signal
        });
        if (!res.ok) throw new Error('Failed to check tech stack');
        return res.json();
    },

    async checkStructuredData(url: string, projectId?: string, scanId?: string, signal?: AbortSignal): Promise<any> {
        const res = await fetch(`${API_URL}/scan/structured-data?url=${encodeURIComponent(url)}&projectId=${projectId || ''}&scanId=${scanId || ''}`, {
            signal
        });
        if (!res.ok) throw new Error('Failed to check structured data');
        return res.json();
    },

    async checkDesign(url: string, projectId?: string, scanId?: string, signal?: AbortSignal): Promise<any> {
        const res = await fetch(`${API_URL}/scan/design?url=${encodeURIComponent(url)}&projectId=${projectId || ''}&scanId=${scanId || ''}`, {
            signal
        });
        if (!res.ok) throw new Error('Failed to check design');
        return res.json();
    },

    async checkVisibility(url: string, projectId?: string, scanId?: string, signal?: AbortSignal): Promise<any> {
        const res = await fetch(`${API_URL}/scan/visibility?url=${encodeURIComponent(url)}&projectId=${projectId || ''}&scanId=${scanId || ''}`, {
            signal
        });
        if (!res.ok) throw new Error('Failed to check visibility');
        return res.json();
    }
};

