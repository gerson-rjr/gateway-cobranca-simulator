import { Injectable } from '@nestjs/common';
import { Bancos } from './mock-data/banks.mock';
import { Bank } from './interfaces/bank.interface';
import { Contratos } from './mock-data/contracts.mock';
import { Contract } from './interfaces/contract.interface';
import { GetByContractNumberV2Params } from './interfaces/get-by-contract-number-v2';
import { GetByDocumentV2Params } from './interfaces/get-by-document-v2';

@Injectable()
export class ContractService {

  getAvailableFilteringBanks(): Bank[] {
    return Bancos;
  }

  getByDocument(documentNumber: string, bankId?: string): Contract[] {
    const bankIdNumber = Number(bankId)
    const banco = Bancos.find((banco) => bankIdNumber === banco.id
    )
    const nomeBanco = banco?.name.toUpperCase()
    const contratos = Contratos.filter((contrato) => {
      return bankIdNumber ? (
        contrato.nomebanco.toUpperCase() === nomeBanco &&
        contrato.cpf === documentNumber
      ) : contrato.cpf === documentNumber
    }
    );
    return contratos;
  }

  getByContractNumber(contractNumber: string, bankId?: string): Contract[] {
    const bankIdNumber = Number(bankId)
    const banco = Bancos.find((bank) => {
      return bank.id === bankIdNumber
    });
    const nomeBanco = banco?.name.toUpperCase()
    const contratos = Contratos.filter((contrato) => {
      return bankIdNumber ?
        contrato.nomebanco.toUpperCase() === nomeBanco && contrato.contratoUnico === contractNumber
        :
        contrato.contratoUnico === contractNumber
    }
    )
    return contratos
  }

  getByContractNumberV2({contractNumber, bankName, segmentName}: GetByContractNumberV2Params) : Contract[] {

    let contratos = Contratos.filter((contrato) => contrato.contratoUnico === contractNumber)

    if (bankName) {
      contratos = contratos.filter((contrato) => contrato.nomebanco === bankName)
    }

    if (segmentName) {
      contratos = contratos.filter((contrato) => contrato.segmento === segmentName)
    }
    return contratos
  }

  getByDocumentV2({documentNumber, bankName, segmentName, contractNumber} : GetByDocumentV2Params): Contract[]{
    let contratos = Contratos.filter((contrato)=> contrato.cpf === documentNumber)
    if(bankName){
      contratos = contratos.filter((contrato) => contrato.nomebanco ===  bankName)
    }
    if(segmentName){
      contratos = contratos.filter((contrato) => contrato.segmento ===  segmentName)
    }
    if(contractNumber){
      contratos = contratos.filter((contrato) => contrato.contratoUnico ===  contractNumber)
    }
    return contratos
  }
}
