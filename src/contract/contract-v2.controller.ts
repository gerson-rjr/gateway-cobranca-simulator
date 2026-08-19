import { Get, Controller, Query, UseGuards } from "@nestjs/common";
import { ContractService } from "./contract.service";
import { BasicAuthGuard } from "../auth/basic-auth/basic-auth.guard";

@Controller('api/v2/contract')
@UseGuards(BasicAuthGuard)
export class ContractControllerV2 {
    constructor(private readonly contractService: ContractService) { }

    @Get('GetByDocument')
    getByDocument(@Query('documentNumber') documentNumber: string, @Query('contractNumber') contractNumber?: string, @Query('segmentName') segmentName?: string, @Query('bankName') bankName?: string) {
        return this.contractService.getByDocumentV2({documentNumber,  contractNumber, segmentName, bankName})
    }

    @Get('GetByContractNumber')
    getByContractNumberV2(@Query('contractNumber') contractNumber: string, @Query('segmentName') segmentName?: string, @Query('bankName') bankName?: string) {
        return this.contractService.getByContractNumberV2({contractNumber, bankName, segmentName})
    }
}