import React, { useState } from "react";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import auth from "../../firebase/firebase.init";
import { GithubAuthProvider } from "firebase/auth";
const Login = () => {
  const provider = new GoogleAuthProvider();

  const GithubProvider = new GithubAuthProvider();

  const [user, setUser] = useState(null);
  // Google SignIn Button Handler Function.

  const HandleGoogleBtn = () => {
    console.log("google sign in btn clicked");
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Sign Out Button Handler Function.
  const handleSignOut = () => {
    console.log("sign out btn clicked");
    signOut(auth)
      .then(() => {
        console.log("Sign-out successful.");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Github SignIn Button Handler Function.

  const HandleGithubBtn = () => {
    console.log("github sign in btn clicked");
    signInWithPopup(auth, GithubProvider)
      .then((res) => {
        console.log(res);
        setUser(res.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      {/* <h2>Please Login</h2>
      <h2>Signout </h2> */}
      {/* conditional rendering, jodi user thakbe tokhoni sign out button
      dekhabe, else sign in button dekhabe na. */}

      {user ? (
        <button className="btn btn-primary" onClick={handleSignOut}>
          Sign out
        </button>
      ) : (
        <>
          <button onClick={HandleGoogleBtn} className="btn btn-primary">
            Sign in with Google.
          </button>
          <button onClick={HandleGithubBtn} className="btn btn-primary">
            Sign in with Github
          </button>
        </>
      )}
      {user && (
        <div>
          <h3>Welcome to the Dashboard</h3>
          <h4>The user name is : {user.displayName}</h4>
          <p>The user email is : {user.email}</p>
          {user.photoURL && <img src={user.photoURL} alt="User profile" />}
        </div>
      )}
    </div>
  );
};

export default Login;
