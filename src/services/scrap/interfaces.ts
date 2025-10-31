import { HttpRequest } from "../../controllers/films/interfaces"
import { TquetyParams } from "../../routes/interfaces"

export type Dados = {
    image: string | null | undefined,
    title: string | null | undefined,
    year: string | null | undefined,
    genre: string | null | undefined,
    link: string | null | undefined
}
export interface IscrapingData {
    status: string,
    data: Dados[]
}

export interface IcurrentFilm{
    image: string,
    title: string,
    year: string,
    genre: string,
    duration: string,
    videoContent: {
        poster: string,
        link: string
    }[]
}

export interface Iscraping {
    getAll(): Promise<IscrapingData>,
    getDestaques(): Promise<IscrapingData>,
    getMaisAssit(): Promise<IscrapingData>,
    getUltAdicionados(): Promise<IscrapingData>,
    getLancamento(): Promise<IscrapingData>,

    getFilms(Page: HttpRequest): Promise<IscrapingData>,
    //getListFilmsByPage(Page: string): Promise<IscrapingData>,
    getFilmsById(Id: HttpRequest): Promise<IscrapingData>
    
}