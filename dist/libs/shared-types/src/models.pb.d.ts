import { Observable } from 'rxjs';
export declare const protobufPackage = "models";
export interface FindOneRequest {
    id: number;
}
export interface FindAllRequest {
    page: number;
    limit: number;
}
export interface LikePlaneRequest {
    id: number;
}
export interface PlanesResponse {
    planes: Plane[];
}
export interface Plane {
    id: number;
    name: string;
    description: string;
    category: string;
    likes: number;
}
export interface ModelsService {
    FindOne(request: FindOneRequest): Observable<Plane>;
    FindAll(request: FindAllRequest): Observable<PlanesResponse>;
    LikePlane(request: LikePlaneRequest): Observable<Plane>;
}
