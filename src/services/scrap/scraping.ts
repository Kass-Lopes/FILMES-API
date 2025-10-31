
import jsdom from "jsdom"
import { Dados, Iscraping, IscrapingData } from "./interfaces"
import axios from "axios"
import dns from "dns";
import https from "https";
import { Headers } from "../../utils/headers";
import { HttpRequest } from "../../controllers/films/interfaces";
import { TquetyParams } from "../../routes/interfaces";

dns.setDefaultResultOrder("ipv4first");

export class Scraping implements Iscraping {

    async getAll(): Promise<IscrapingData> {

        const agent = new https.Agent({ family: 4 })

        try{   
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })

            const DOM = new jsdom.JSDOM(response.data)
            const cards = DOM.window.document.querySelectorAll(".card")

            const Data: Dados[] = []

            cards.forEach((element)=>{
                const link = element.querySelector("a")?.href
                const image = element.querySelector("img")?.getAttribute("src")

                const cardContent = element.querySelector(".card__content")

                const title = cardContent?.querySelector("h3")?.textContent
                const genre = cardContent?.querySelector(".span-category")?.textContent
                const year = cardContent?.querySelector(".span-year")?.textContent

                const results = {
                    image: image,
                    title: title,
                    year: year,
                    genre: genre,
                    link: link,
                }
                Data.push(results)
            }) 
            
            return {
                status: "success",
                data: Data
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        }
    }

    async getDestaques(): Promise<IscrapingData> {

        const agent = new https.Agent({ family: 4 })

        try{   
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })

            const DOM = new jsdom.JSDOM(response.data)
            const sectionDestaques = DOM.window.document.querySelector(".home")

            const Data: Dados[] = []
            const cards = sectionDestaques?.querySelectorAll(".card")

            cards?.forEach((element)=>{
                const link = element.querySelector("a")?.href
                const image = element.querySelector("img")?.getAttribute("src")

                const cardContent = element.querySelector(".card__content")

                const title = cardContent?.querySelector("h3")?.textContent
                const genre = cardContent?.querySelector(".span-category")?.textContent
                const year = cardContent?.querySelector(".span-year")?.textContent

                const results = {
                    image: image,
                    title: title,
                    year: year,
                    genre: genre,
                    link: link,
                }
                Data.push(results)
            })
            
            return {
                status: "success",
                data: Data
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        } 
      
    }

    async getLancamento(): Promise<IscrapingData> {

        const agent = new https.Agent({ family: 4 })

        try{   
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })

            const DOM = new jsdom.JSDOM(response.data)
            const sectionLancamentos = DOM.window.document.querySelector("#lancamentos_recentes")

            const Data: Dados[] = []
            const cards = sectionLancamentos?.querySelectorAll(".card")

            cards?.forEach((element)=>{
                const link = element.querySelector("a")?.href
                const image = element.querySelector("img")?.getAttribute("data-src")

                const cardContent = element.querySelector(".card__content")

                const title = cardContent?.querySelector("h3")?.textContent
                const genre = cardContent?.querySelector(".span-category")?.textContent
                const year = cardContent?.querySelector(".span-year")?.textContent

                const results = {
                    image: image,
                    title: title,
                    year: year,
                    genre: genre,
                    link: link,
                }
                Data.push(results)
            })
            
            return {
                status: "success",
                data: Data
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        } 
    }

    async getMaisAssit(): Promise<IscrapingData> {
        const agent = new https.Agent({ family: 4 })

        try{   
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })

            const DOM = new jsdom.JSDOM(response.data)
            const sectionMaisAssistidos = DOM.window.document.querySelector("#owl_assistidos")

            const Data: Dados[] = []
            const cards = sectionMaisAssistidos?.querySelectorAll(".card")

            cards?.forEach((element)=>{
                const link = element.querySelector("a")?.href
                const image = element.querySelector("img")?.getAttribute("data-src")

                const cardContent = element.querySelector(".card__content")

                const title = cardContent?.querySelector("h3")?.textContent
                const genre = cardContent?.querySelector(".span-category")?.textContent
                const year = cardContent?.querySelector(".span-year")?.textContent

                const results = {
                    image: image,
                    title: title,
                    year: year,
                    genre: genre,
                    link: link,
                }
                Data.push(results)
            })
            
            return {
                status: "success",
                data: Data
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        } 
    }

    async getUltAdicionados(): Promise<IscrapingData> {
        const agent = new https.Agent({ family: 4 })

        try{   
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })

            const DOM = new jsdom.JSDOM(response.data)
            const sectionUltAdicionados = DOM.window.document.querySelector("#owl_ultimos")

            const Data: Dados[] = []
            const cards = sectionUltAdicionados?.querySelectorAll(".card")

            cards?.forEach((element)=>{
                const link = element.querySelector("a")?.href
                const image = element.querySelector("img")?.getAttribute("data-src")

                const cardContent = element.querySelector(".card__content")

                const title = cardContent?.querySelector("h3")?.textContent
                const genre = cardContent?.querySelector(".span-category")?.textContent
                const year = cardContent?.querySelector(".span-year")?.textContent

                const results = {
                    image: image,
                    title: title,
                    year: year,
                    genre: genre,
                    link: link,
                }
                Data.push(results)
            })
            
            return {
                status: "success",
                data: Data
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        } 
    }

    async getFilms(Page: HttpRequest): Promise<IscrapingData> {
        const agent = new https.Agent({ family: 4 })

        try{
            /*  
            const response = await axios.get("https://assistir.biz",{
                httpsAgent: agent,
                headers: Headers
            })
            */
            console.log(Page)
            return {
                status: "success",
                data: []
            }
            
        }catch(Error: any){
            console.error(" A requisição Falhou "+ Error)
            return {
                status: "failed",
                data: []
            }
        } 
    }
 
    async getFilmsById(Id: HttpRequest): Promise<IscrapingData> {
        throw new Error("Method not implemented.");
    }
    
}