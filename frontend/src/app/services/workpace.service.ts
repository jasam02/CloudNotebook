import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Workspace {
    id?: string;
    name: string;
    decription: string;
    owner: string;
    createdAt?: string;
    updatedAt?: string;
}

@Injectable({
    providedIn: 'root'
})

export class WorkspaceService {
    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:3000/api/workspaces';

    getWorkspaces(): Observable<Workspace[]> {
        return this.http.get<Workspace[]>(this.baseUrl);
    }

    createWorkspace(workspace: Workspace): Observable<Workspace> {
        return this.http.post<Workspace>(this.baseUrl, workspace);
    }

    deleteWorkspace(id: string): Observable<{message: string}> {
        return this.http.delete<{message: string}>(`${this.baseUrl}/${id}`);
    }
}

