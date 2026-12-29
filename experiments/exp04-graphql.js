// Exp 4: basic GraphQL API with express-graphql
// Run: node exp04-graphql.js, then open http://localhost:4000/graphql
import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";

const schema = buildSchema(`
  type Query {
    hello: String
    greet(name: String!): String
  }
`);

const root = {
  hello: () => "Hello from GraphQL",
  greet: ({ name }) => `Hello, ${name}!`,
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // browser UI for testing queries
  })
);

app.listen(4000, () => {
  console.log("GraphQL running on http://localhost:4000/graphql");
});
