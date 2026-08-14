import { Module } from '@nestjs/common';
import { ContractService } from './contract.service';
import { ContractControllerV1 } from './contract-v1.controller';
import { ContractControllerV2 } from './contract-v2.controller';

@Module({
  controllers: [ContractControllerV1, ContractControllerV2],
  providers: [ContractService],
})
export class ContractModule {}
