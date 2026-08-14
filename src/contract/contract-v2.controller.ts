import { Get, Controller, Query } from "@nestjs/common";
import { ContractService } from "./contract.service";

@Controller('api/v2/contract')
export class ContractControllerV2{
    constructor(private readonly contractService: ContractService){}

    @Get('GetByDocument')
    getByDocument(@Query('documentNumber') documentNumber:string, @Query('contractNumber') contractNumber?:string, @Query('segmentName') segmentName?:string, @Query('bankName') bankName?:string){
    }

    @Get('GetByContractNumber')
    getByContractNumber(@Query('contractNumber') contractNumber:string, @Query('segmentName') segmentName?:string, @Query('bankName') bankName?:string){
    }
}