
import { Injectable } from '@nestjs/common';

// Simple UUID generator to avoid dependencies
function uuidv4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export class MockPrismaClient {
    private store = {
        users: [] as any[],
        projects: [] as any[],
        scans: [] as any[],
        scanResults: [] as any[],
    };

    constructor() {
        console.log("!!! USING MOCK PRISMA CLIENT (IN-MEMORY) !!!");
        // Create default user
        this.store.users.push({
            id: 'default-user',
            email: 'admin@revolus.com',
            name: 'Admin User'
        });
    }

    user = {
        findFirst: async () => this.store.users[0],
        create: async ({ data }: any) => {
            const user = { id: uuidv4(), ...data };
            this.store.users.push(user);
            return user;
        },
        findMany: async () => this.store.users,
    };

    project = {
        findMany: async (args?: any) => {
            // Simple sort by createdAt desc if requested
            let res = [...this.store.projects];
            res.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

            // Include scans
            if (args?.include?.scans) {
                return res.map(p => ({
                    ...p,
                    scans: this.store.scans.filter(s => s.projectId === p.id)
                        .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
                        .slice(0, 1) // take 1 for list view
                }));
            }
            return res;
        },
        create: async ({ data }: any) => {
            const project = {
                id: uuidv4(),
                ...data,
                createdAt: new Date(),
                updatedAt: new Date(),
                scans: []
            };
            this.store.projects.push(project);
            return project;
        },
        findUnique: async ({ where, include }: any) => {
            const p = this.store.projects.find(x => x.id === where.id);
            if (!p) return null;

            if (include?.scans) {
                return {
                    ...p,
                    scans: this.store.scans.filter(s => s.projectId === p.id)
                        .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
                };
            }
            return p;
        }
    };

    scan = {
        create: async ({ data }: any) => {
            const scan = {
                id: uuidv4(),
                ...data,
                startedAt: new Date(),
                // completedAt handled by update? No, usually separate.
            };
            this.store.scans.push(scan);
            return scan;
        },
        findMany: async ({ where }: any) => {
            return this.store.scans.filter(s => s.projectId === where.projectId);
        },
        delete: async ({ where }: any) => {
            const idx = this.store.scans.findIndex(s => s.id === where.id);
            if (idx !== -1) {
                const deleted = this.store.scans[idx];
                this.store.scans.splice(idx, 1);
                return deleted;
            }
            return null; // Prisma usually throws
        },
        deleteMany: async ({ where }: any) => {
            const initialLen = this.store.scans.length;
            if (where.id && where.id.in) {
                const ids = where.id.in;
                this.store.scans = this.store.scans.filter(s => !ids.includes(s.id));
            } else if (where.projectId) {
                this.store.scans = this.store.scans.filter(s => s.projectId !== where.projectId);
            }
            return { count: initialLen - this.store.scans.length };
        }
    };

    scanResult = {
        create: async ({ data }: any) => {
            const result = { id: uuidv4(), ...data };
            this.store.scanResults.push(result);
            return result;
        },
        deleteMany: async ({ where }: any) => {
            if (where.scanId) {
                const initialLen = this.store.scanResults.length;
                if (where.scanId && typeof where.scanId === 'object' && where.scanId.in) {
                    const ids = where.scanId.in;
                    this.store.scanResults = this.store.scanResults.filter(r => !ids.includes(r.scanId));
                } else {
                    this.store.scanResults = this.store.scanResults.filter(r => r.scanId !== where.scanId);
                }
                return { count: initialLen - this.store.scanResults.length };
            }
            return { count: 0 };
        }
    };

    $connect = async () => { };
    $disconnect = async () => { };
}
