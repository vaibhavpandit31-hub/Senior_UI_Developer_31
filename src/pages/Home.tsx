import Layout from "@/components/Layout/layout";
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

const Home = () => {
  return (
    <Layout>
        <Sample />
        <Posts />
        <GraphQLQuery
          endpoint="https://countries.trevorblades.com/"
          query={continentsQuery}
        />
    </Layout>
  );
}

export default Home;
