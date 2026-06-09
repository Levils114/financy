import { gql } from "@apollo/client";

export const GET_DASHBOARD_DATA = gql`
  query GetDashboardData($limit: Int, $offset: Int) {
    transactions(limit: $limit, offset: $offset) {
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
    categories {
      id
      name
      color
      icon
    }
  }
`;