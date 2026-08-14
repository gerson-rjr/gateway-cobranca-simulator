import { Controller, Get, Query } from '@nestjs/common';
import { ContractService } from './contract.service';


@Controller('api/v1/contract')
export class ContractControllerV1 {
  constructor(private readonly contractService: ContractService) { }


  @Get('GetAvailableFilteringBanks')
  getByAvailableFilteringBanks() {
    return '';
  }

  @Get('GetByDocument')
  getByDocument(@Query('documentNumber') documentNumber:string, @Query('bankId') bankId?:number) {
    return '';
  }

  @Get('GetByContractNumber')
  getByContractNumber(@Query('contractNumber') contractNumber:string, @Query('bankId') bankId?:number) {
    return '';
  }

}
