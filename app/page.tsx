"use client";

import { useContext } from "react";
import { AppContext, type AppContextValue } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Steps from "@/components/Steps";
import Description from "@/components/Description";
import GenerateBtn from "@/components/GenerateBtn";
import Footer from "@/components/Footer";
import Login from "@/components/Login";

export default function Home() {
  const { showLogin } = useContext(AppContext) as AppContextValue;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Header />
        <Steps />
        <Description />
        <GenerateBtn />
      </main>
      <Footer />
      {showLogin && <Login />}
    </div>
  );
}
