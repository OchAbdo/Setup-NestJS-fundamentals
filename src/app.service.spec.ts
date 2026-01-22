import { Test, TestingModule } from "@nestjs/testing"
import { AppService } from "./app.service"

describe('AppService' , () =>{

    let appService : AppService

    beforeEach(async() => {
        const module : TestingModule = await Test.createTestingModule({
            providers : [AppService]
        }).compile()

        appService = module.get<AppService>(AppService)
    })

    it('should be defined' , () =>{
        expect(appService).toBeDefined()
    })

    it('getHealth should be return status OK', ()=>{
        const result = appService.getHealth()
        expect(result).toStrictEqual({status : "OK"})
    })


})