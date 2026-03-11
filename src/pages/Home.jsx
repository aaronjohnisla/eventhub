import React from "react";
import Header from "../components/Header.jsx";
import Main from "../components/Main.jsx";
import Footer from "../components/Footer.jsx";
import PageWrapper from "../components/Pagewrapper.jsx";

const Home = () => {
    return (
        <PageWrapper>
            <Header />
            <Main>This is the homepage</Main>
            <Footer />
        </PageWrapper>
    );
};

export default Home;