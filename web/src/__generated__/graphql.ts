/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type CategorizedLoanPayments = {
  __typename?: 'CategorizedLoanPayments';
  dueDate?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  interestRate?: Maybe<Scalars['Float']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  paymentDate?: Maybe<Scalars['String']['output']>;
  principal?: Maybe<Scalars['Int']['output']>;
  status: Scalars['String']['output'];
};

export type ExistingLoans = {
  __typename?: 'ExistingLoans';
  dueDate?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  interestRate?: Maybe<Scalars['Float']['output']>;
  loanPayments?: Maybe<Array<Maybe<LoanPayments>>>;
  name?: Maybe<Scalars['String']['output']>;
  principal?: Maybe<Scalars['Int']['output']>;
};

export type LoanPayments = {
  __typename?: 'LoanPayments';
  id?: Maybe<Scalars['Int']['output']>;
  loanId?: Maybe<Scalars['Int']['output']>;
  paymentDate?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  categorizedLoanPayments?: Maybe<Array<Maybe<CategorizedLoanPayments>>>;
  loanPayments?: Maybe<Array<Maybe<LoanPayments>>>;
  loans?: Maybe<Array<Maybe<ExistingLoans>>>;
};

export type Categorized_Loan_PaymentsQueryVariables = Exact<{ [key: string]: never; }>;


export type Categorized_Loan_PaymentsQuery = { __typename?: 'Query', categorizedLoanPayments?: Array<{ __typename?: 'CategorizedLoanPayments', id?: number | null, name?: string | null, principal?: number | null, interestRate?: number | null, dueDate?: string | null, paymentDate?: string | null, status: string } | null> | null };

export type Get_LoansQueryVariables = Exact<{ [key: string]: never; }>;


export type Get_LoansQuery = { __typename?: 'Query', loans?: Array<{ __typename?: 'ExistingLoans', id?: number | null, name?: string | null, principal?: number | null, interestRate?: number | null, dueDate?: string | null, loanPayments?: Array<{ __typename?: 'LoanPayments', id?: number | null, loanId?: number | null, paymentDate?: string | null } | null> | null } | null> | null };

export type Get_Loan_PaymentsQueryVariables = Exact<{ [key: string]: never; }>;


export type Get_Loan_PaymentsQuery = { __typename?: 'Query', loanPayments?: Array<{ __typename?: 'LoanPayments', id?: number | null, loanId?: number | null, paymentDate?: string | null } | null> | null };


export const Categorized_Loan_PaymentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CATEGORIZED_LOAN_PAYMENTS"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"categorizedLoanPayments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"principal"}},{"kind":"Field","name":{"kind":"Name","value":"interestRate"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}},{"kind":"Field","name":{"kind":"Name","value":"paymentDate"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode<Categorized_Loan_PaymentsQuery, Categorized_Loan_PaymentsQueryVariables>;
export const Get_LoansDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GET_LOANS"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"loans"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"principal"}},{"kind":"Field","name":{"kind":"Name","value":"interestRate"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}},{"kind":"Field","name":{"kind":"Name","value":"loanPayments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"loanId"}},{"kind":"Field","name":{"kind":"Name","value":"paymentDate"}}]}}]}}]}}]} as unknown as DocumentNode<Get_LoansQuery, Get_LoansQueryVariables>;
export const Get_Loan_PaymentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GET_LOAN_PAYMENTS"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"loanPayments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"loanId"}},{"kind":"Field","name":{"kind":"Name","value":"paymentDate"}}]}}]}}]} as unknown as DocumentNode<Get_Loan_PaymentsQuery, Get_Loan_PaymentsQueryVariables>;