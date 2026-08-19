import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ContractService } from './contract.service';
import { BasicAuthGuard } from '../auth/basic-auth/basic-auth.guard';


@Controller('api/v1/contract')
@UseGuards(BasicAuthGuard)
export class ContractControllerV1 {
  constructor(private readonly contractService: ContractService) { }

  @Get('GetAvailableFilteringBanks')
  getAvailableFilteringBanks() {
    return this.contractService.getAvailableFilteringBanks();
  }

  @Get('GetByDocument')
  getByDocument(@Query('documentNumber') documentNumber: string, @Query('bankId') bankId?: string) {
    return this.contractService.getByDocument(documentNumber, bankId);
  }

  @Get('GetByContractNumber')
  getByContractNumber(@Query('contractNumber') contractNumber: string, @Query('bankId') bankId?: string) {
    return this.contractService.getByContractNumber(contractNumber, bankId);
  }
}
