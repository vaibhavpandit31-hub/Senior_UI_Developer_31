import GraphQLQuery from "@/components/GraphQLQuery/graphQLQuery";
import Posts from "@/components/Posts/posts";
import Sample from "@/components/Sample/sample";

const continentsQuery = `
  query Continents {
    continents {
      code
      name
    }
  }
`;

export default function HomePage() {
  return (
    <>
      <Posts />
      <GraphQLQuery
        endpoint="https://countries.trevorblades.com/"
        query={continentsQuery}
      />
      <Sample />
    </>
  );
}
