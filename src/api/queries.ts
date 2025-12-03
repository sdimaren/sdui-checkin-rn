import { gql } from 'graphql-request';

export const START_CHECK_IN = gql`
  query StartCheckIn {
    startCheckIn {
      screenId
      steps {
        id
        title
        components {
          type
          props
          children {
            type
            props
          }
        }
      }
    }
  }
`;

export const SUBMIT_STEP = gql`
  mutation SubmitStep($sessionId: ID!, $stepId: String!, $data: JSON!) {
    submitStep(sessionId: $sessionId, stepId: $stepId, data: $data) {
      screenId
      steps {
        id
        title
        components {
          type
          props
          children {
            type
            props
          }
        }
      }
    }
  }
`;
