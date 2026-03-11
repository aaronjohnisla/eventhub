import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Main from "../components/Main";
import PageWrapper from "../components/Pagewrapper";
import Card from "../components/Card";
import Input from "../components/Input";
import supabase from "../utils/supabase";

const Register = () => {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: ""
    });

    const handleInputChange = (event) => {
        const inputName = event.target.name;
        const inputValue = event.target.value;
        setFormData({
            ...formData,
            [inputName]: inputValue
        });
    };

    const handleRegister = async () => {
        const { data, error } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password
        });

        if (error) {
            console.error("Signup error:", error);
            alert(error.message);
            return;
        }

        console.log("Signup success:", data);
    };

    return (
        <PageWrapper>
            <Header />
            <Main className="flex justify-center">
                <div className="flex items-center">
                    <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                        <h1 className="text-xl font-bold mb-6">Signup</h1>

                        <Input
                            label="Firstname"
                            name="firstname"
                            type="text"
                            placeholder="Enter your name"
                            className="w-full transition-all duration-300 hover:border-gray-500 hover:shadow-sm"
                            onChange={handleInputChange}
                        />

                        <Input
                            label="Lastname"
                            name="lastname"
                            type="text"
                            placeholder="Enter your lastname"
                            className="w-full transition-all duration-300 hover:border-gray-500 hover:shadow-sm"
                            onChange={handleInputChange}
                        />

                        <Input
                            label="Email"
                            name="email"
                            type="email"
                            placeholder="Enter your Email"
                            className="w-full transition-all duration-300 hover:border-gray-500 hover:shadow-sm"
                            onChange={handleInputChange}
                        />

                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="Enter your Password"
                            className="w-full mb-5 transition-all duration-300 hover:border-gray-500 hover:shadow-sm"
                            onChange={handleInputChange}
                        />

                        <button
                            className="btn btn-primary rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
                            onClick={handleRegister}
                        >
                            Signup
                        </button>
                    </Card>
                </div>
            </Main>
            <Footer />
        </PageWrapper>
    );
};

export default Register