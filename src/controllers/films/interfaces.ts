import { Request } from "express"
import { 
    IscrapingData
} 
from "../../services/scrap/interfaces"
import { TquetyParams } from "../../routes/interfaces"

export interface HttpResponse {
    status: number,
    body: IscrapingData | string
}

export interface HttpRequest {
    params?: string,
    body?: string,
    page?: string | undefined
}

export interface IscrapController {
    getAll(): Promise<HttpResponse>,
    getDestaques(): Promise<HttpResponse>,
    getMaisAssit(): Promise<HttpResponse>,
    getUltAdicionados(): Promise<HttpResponse>,
    getLancamento(): Promise<HttpResponse>,

    getFilms(Page: HttpRequest): Promise<HttpResponse>,
    //getListFilmsByPage(Page: string): Promise<HttpRequest>,
    getFilmsById(Id: HttpRequest): Promise<HttpResponse>
}