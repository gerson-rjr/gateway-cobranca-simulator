import { Injectable } from '@nestjs/common';


@Injectable()
export class ContractService {

  findAll() {
    return `This action returns all contract`;
  }

  findOne(id: number) {
    return `This action returns a #${id} contract`;
  }

}
