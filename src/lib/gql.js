// src/lib/gql.js
import "dotenv/config";

const API_URL = process.env.GEO_API_URL || "https://testnet-api.geobrowser.io/graphql";

export async function gql(query, variables) {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (json.errors) {
        // keep this noisy for now—CLI users want to see the real GraphQL failure
        console.error("GraphQL errors:", JSON.stringify(json.errors, null, 2));
        throw new Error(json.errors[0]?.message || "GraphQL error");
    }

    return json.data;
}