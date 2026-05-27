import React from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import BlogList from "../components/BlogList";


function Home(){
    return(
        <>
        <Navbar />
        <Header />
        <BlogList />
        </>
    )
}
export default Home