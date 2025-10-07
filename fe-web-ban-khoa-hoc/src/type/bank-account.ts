type BankAccount = {
  id: number;
  bank_name: string;
  account_number: number;
  account_holder_name: string;
  is_default: boolean;
};

type BankAccountResponse = {
  data: BankAccount[];
};

export type { BankAccount, BankAccountResponse };
