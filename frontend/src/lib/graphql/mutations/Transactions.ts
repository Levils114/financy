import { gql } from "@apollo/client";

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction(
    $description: String!
    $amount: Float!
    $type: String!
    $categoryId: String!
    $date: String!
  ) {
    createTransaction(
      description: $description
      amount: $amount
      type: $type
      categoryId: $categoryId
      date: $date
    ) {
      id
      description
      amount
      date
      type
      category {
        id
        name
        color
        icon
      }
    }
  }
`;

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction(
    $id: String!
    $description: String
    $amount: Float
    $type: String
    $categoryId: String
    $date: String
  ) {
    updateTransaction(
      id: $id
      description: $description
      amount: $amount
      type: $type
      categoryId: $categoryId
      date: $date
    ) {
      id
      description
      amount
      date
      type
      category {
        id
        name
        color
        icon
      }
    }
  }
`;

export const DELETE_TRANSACTION_MUTATION = gql`
  mutation DeleteTransaction($id: String!) {
    deleteTransaction(id: $id)
  }
`;