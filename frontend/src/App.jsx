
import { CryptoContextProvider } from "./components/contex/crypto-context";
import AppLoyaut from "./components/layaut/AppLayout";

export default function App() {
  return (
    <CryptoContextProvider>
     <AppLoyaut/>
    </CryptoContextProvider>
  );
}
