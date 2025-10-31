import { Request, Response, Router } from "express"
import { ScrapController } from "../controllers/films/scrap-controller"
import { Scraping } from "../services/scrap/scraping"
import { TquetyParams } from "./interfaces"
import { HttpRequest } from "../controllers/films/interfaces"

export const Route = Router()

Route.get("/api/home", async (_, res)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getAll()
    res.status(status).json(body)
})

Route.get("/api/destaques", async(_, res)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getDestaques()
    res.status(status).json(body)
})

Route.get("/api/lancamentos", async(_, res)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getLancamento()
    res.status(status).json(body)
})

Route.get("/api/mais-assistidos", async(_, res)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getMaisAssit()
    res.status(status).json(body)
})

Route.get("/api/ultimos-adicionados", async(_, res)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getUltAdicionados()
    res.status(status).json(body)
})

Route.post("/api/filmes", async(req: Request<{}, {}, {}, HttpRequest>, res: Response)=>{
    const scraping = new Scraping()
    const controler = new ScrapController(scraping)

    const { status, body } = await controler.getFilms({ page: req.query.page })
    res.status(status).json(body)
})