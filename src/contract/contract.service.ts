import { Injectable } from '@nestjs/common';
import { Bancos } from './mock-data/banks.mock';
import { Bank } from './interfaces/bank.interface';
import { Contratos } from './mock-data/contracts.mock';
import { Contract } from './interfaces/contract.interface';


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

  getByContractNumber(contractNumber: string, bankId?: string) : Contract[] {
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

}
