export interface Bank {
    id: number,
    name: string,
    crmBanks: CrmBank[]
}

export interface CrmBank{
    id: number,
    description: string,
}