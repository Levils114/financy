import { gql } from "@apollo/client";

export const CREATE_CATEGORY_MUTATION = gql`
  mutation CreateCategory(
    $name: String!
    $color: String
    $icon: String
    $description: String
  ) {
    createCategory(name: $name, color: $color, icon: $icon, description: $description) {
      id
      name
      description
      color
      icon
    }
  }
`;

export const UPDATE_CATEGORY_MUTATION = gql`
  mutation UpdateCategory(
    $id: String!
    $name: String
    $color: String
    $icon: String
    $description: String
  ) {
    updateCategory(id: $id, name: $name, color: $color, icon: $icon, description: $description) {
      id
      name
      description
      color
      icon
    }
  }
`;

export const DELETE_CATEGORY_MUTATION = gql`
  mutation DeleteCategory($id: String!) {
    deleteCategory(id: $id)
  }
`;