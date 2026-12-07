
import Layout from "@/components/Layout/layout";
import Car from "@/components/Car/car";
import SignIn from "@/components/SignIn/signIn";

const About = () => {
    return (
        <Layout >
            <div className="mb-8 mt-8">
                This is <b>About</b> page
            </div>
            <Car />
            <SignIn />
        </Layout>
        )
}

export default About;