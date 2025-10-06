import { Layout, Spin } from "antd";
import AppHeader from "./Appheader"; 
import AppSider from "./AppSIder"; 
import AppContent from "./AppContent"; 
import { useContext } from "react";
import CryptoContext from "../contex/crypto-context";

export default function AppLoyaut() {
   const {loading} = useContext(CryptoContext)

   if (loading) {
    return <Spin fullscreen />;
  }
  return (
    <Layout>
      <AppHeader />
      <Layout>
        <AppSider />
        <AppContent />
      </Layout>
    </Layout>
  );
}
