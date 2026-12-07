
import Layout from "@/components/Layout/layout";
import Timer from "@/components/Timer/timer";
import Grid from "@/components/Grid/grid";

const services = () => {
    return (
        <Layout >
            <div className="mb-8 mt-8">
                <p>This is <b>Service</b> page </p>
                <Timer />
                <Grid />
            </div>
        </Layout>
    )
}

export default services;