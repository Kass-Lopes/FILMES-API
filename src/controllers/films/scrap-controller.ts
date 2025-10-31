import { TquetyParams } from "../../routes/interfaces";
import { Iscraping } from "../../services/scrap/interfaces";
import { HttpRequest, HttpResponse, IscrapController } from "./interfaces";


export class ScrapController implements IscrapController {

    constructor( private readonly scraping: Iscraping ){}
    
    async getAll(): Promise<HttpResponse> {
        try {
            const data = await this.scraping.getAll()
            
            if(!data){
                return {
                    status: 400,
                    body: "Alguma coisa deu errado!"
                }
            }
            
            return {
                status: 200,
                body: data
            }
        } catch (error) {
            console.log(error)
            return {
                status: 400,
                body: `${error}`
            }
        }
    }

    async getDestaques(): Promise<HttpResponse> {
        
        try{
            const data = await this.scraping.getDestaques()

            if(!data){
                return {
                    status: 400,
                    body: "Alguma coisa deu errado!"
                }
            }

            return {
                status: 200,
                body: data
            }
        }catch(error){
            return {
                status: 400,
                body: error+""
            }
        }
    }

    async getMaisAssit(): Promise<HttpResponse> {
        try {
            const data = await this.scraping.getMaisAssit()

            if(!data){
                return{
                    status: 400,
                    body: "Alguma coisa deu errado!"
                }
            }
            return {
                status: 200,
                body: data
            }
        } catch (error) {
            return {
                status: 400,
                body: error+""
            }
        }
    }

    async getUltAdicionados(): Promise<HttpResponse> {
        try {
            const data = await this.scraping.getUltAdicionados()

            if(!data){
                 return {
                    status: 400,
                    body: "Alguma coisa deu errado!"
                 }
            }
            return {
                status: 200,
                body: data
            }
        } catch (error) {
            return {
                status: 400,
                body: error+""
            }
        }
    }

    async getLancamento(): Promise<HttpResponse> {
        try {
            const data = await this.scraping.getLancamento()

            if(!data){
                 return {
                    status: 400,
                    body: "Alguma coisa deu errado!"
                 }
            }
            return {
                status: 200,
                body: data
            }
        } catch (error) {
            return {
                status: 400,
                body: error+""
            }
        }
    }

    async getFilms(Page: HttpRequest): Promise<HttpResponse> {
        
        try {
            const data = await this.scraping.getFilms(Page)
            if(!data){
                return{
                    status: 400,
                    body: "Alguma coisa deu errado!"
                }
            }

            return {
                status: 200,
                body: data
            }
        } catch (error) {
            return{
                status: 400,
                body: error+""
            }
        }
    }

    async getFilmsById(Id: HttpRequest): Promise<HttpResponse> {
        throw new Error("Method not implemented.");
    }
  
}