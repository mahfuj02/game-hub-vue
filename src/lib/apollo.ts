import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client/core';

const graphQlUrl =
  import.meta.env.VITE_GRAPHQL_API_URL || 'https://countries.trevorblades.com/graphql';

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: graphQlUrl }),
  cache: new InMemoryCache(),
});
