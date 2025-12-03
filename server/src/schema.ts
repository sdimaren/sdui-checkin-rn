export const typeDefs = `#graphql
  scalar JSON

  type Component {
    type: String!
    props: JSON
    children: [Component]
  }

  type Step {
    id: String!
    title: String!
    components: [Component!]!
  }

  type ScreenLayout {
    screenId: String!
    steps: [Step!]!
  }

  type Query {
    startCheckIn: ScreenLayout
  }

  type Mutation {
    submitStep(sessionId: ID!, stepId: String!, data: JSON!): ScreenLayout
  }
`;

