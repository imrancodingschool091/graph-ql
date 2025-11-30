import { ApolloServer, gql } from "apollo-server";

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
  }

  type Query {
    users: [User]
  }
`;

const users = [
  { id: "1", name: "Imran" },
  { id: "2", name: "Ali" },
  { id: "3", name: "vikash" },
  { id: "4", name: "mohit" }
];

const resolvers = {
  Query: {
    users: () => users
  }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen({ port: 5000 }).then(() => {
  console.log("GraphQL is running on port 5000");
});
