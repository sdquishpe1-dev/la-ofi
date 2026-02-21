import React from 'react';
import { Navigate } from 'react-router-dom';

const AuthenticatedRedirectRoute = ({ usuario, redirectTo, children, isEmailVerified }) => {
  if (!usuario || !isEmailVerified) {
    return <Navigate to={redirectTo} />;
  }

  return children;
};

export default AuthenticatedRedirectRoute;
