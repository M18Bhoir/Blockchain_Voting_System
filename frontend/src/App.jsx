import { useState, useEffect } from "react";
import LandingPage from "./components/pages/LandingPage";
import SignInPage from "./components/pages/SignInPage";
import SignUpPage from "./components/pages/SignUpPage";
import UserDashboard from "./components/pages/UserDashboard";
import AdminDashboard from "./components/pages/AdminDashboard";
import { getContract } from "./contracts/getContract"; // Ensure this import is correct

function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [contract, setContract] = useState(null);
  const [signedIn, setSignedIn] = useState(false); 
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    const fetchContract = async () => {
      if (walletConnected) {
        try {
          const loadedContract = await getContract();
          setContract(loadedContract);

          const adminAddress = await loadedContract.admin();
          if (walletAddress.toLowerCase() === adminAddress.toLowerCase()) {
            setUserRole("admin");
          } else {
            setUserRole("user");
          }
        } catch (error) {
          console.error("Error fetching contract or admin address:", error);
        }
      }
    };
    fetchContract();
  }, [walletConnected, walletAddress]);

  const handleWalletConnect = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setWalletAddress(accounts[0]);
        setWalletConnected(true);
  
        // ✅ User must now manually sign in before role is set
        setSignedIn(false);
      } else {
        alert("Please install MetaMask!");
      }
    } catch (error) {
      console.error("Wallet connection failed:", error);
    }
  };
  
  const handleSignUpClick = () => {
    setShowSignUp(true);
  };

  const handleSignIn = async (role, wallet, username, email, password) => {
    setSignedIn(true); // ✅ Now the user is considered signed in
  
    try {
      const loadedContract = await getContract();
      setContract(loadedContract);
  
      const adminAddress = await loadedContract.admin();
      if (wallet.toLowerCase() === adminAddress.toLowerCase()) {
        setUserRole("admin");
      } else {
        setUserRole("user");
      }
    } catch (error) {
      console.error("Error fetching contract or admin address:", error);
    }
  };
  
  const handleLogout = () => {
    setUserRole("");
    setWalletConnected(false);
    setWalletAddress("");
    setContract(null);
    setShowSignUp(false);
  };

  return (
    <>
      {!walletConnected ? (
        <LandingPage onConnect={handleWalletConnect} />
      ) : !signedIn ? (
        showSignUp ? (
          <SignUpPage onSignUp={handleSignIn} />
        ) : (
          <SignInPage onSignIn={handleSignIn} onSignUpClick={handleSignUpClick} />
        )
      ) : userRole === "user" ? (
        <UserDashboard wallet={walletAddress} contract={contract} onLogout={handleLogout} />
      ) : (
        <AdminDashboard wallet={walletAddress} contract={contract} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;