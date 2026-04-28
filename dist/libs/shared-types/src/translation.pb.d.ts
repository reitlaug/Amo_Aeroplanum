import { Observable } from "rxjs";
export declare const protobufPackage = "translation";
export interface TranslateRequest {
    text: string;
    targetLanguage: string;
}
export interface TranslateResponse {
    originalText: string;
    translatedText: string;
}
export declare const TRANSLATION_PACKAGE_NAME = "translation";
export interface TranslationService {
    translate(request: TranslateRequest): Observable<TranslateResponse>;
}
export interface TranslationServiceController {
    translate(request: TranslateRequest): Promise<TranslateResponse> | Observable<TranslateResponse> | TranslateResponse;
}
export declare function TranslationServiceControllerMethods(): (constructor: Function) => void;
export declare const TRANSLATION_SERVICE_NAME = "TranslationService";
