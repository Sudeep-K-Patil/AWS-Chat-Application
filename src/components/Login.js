import React from "react";
import { withAuthenticator } from "@aws-amplify/ui-react";

function Login({ signOut, user }) {
  return (
    <div>
      <h2>Hello {user.username}</h2>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}

export default withAuthenticator(Login);
