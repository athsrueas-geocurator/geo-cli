// src/commands/spaces.js
import { gql } from "../lib/gql.js";

const LIST_SPACES_QUERY = `
  query ($first: Int!) {
    spaces(first: $first) {
      id
      type
    }
  }
`;

export async function spacesList({ first }) {
    const data = await gql(LIST_SPACES_QUERY, { first });
    return data?.spaces ?? [];
}