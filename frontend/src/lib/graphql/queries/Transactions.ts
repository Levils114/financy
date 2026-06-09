import { gql } from "@apollo/client";

export const GET_TRANSACTIONS = gql`
  query GetTransactions(
    $limit: Int!
    $offset: Int!
    $search: String
    $type: String
    $categoryId: String
    $date: String
  ) {
    transactions(
      limit: $limit
      offset: $offset
      search: $search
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
        icon
        color
      }
    }
  }
`;