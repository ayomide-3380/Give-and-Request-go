import { useNavigate } from "react-router-dom";
import AuthForm from "@/components/auth/AuthForm";
import { Seo } from "@/components/Seo";

const Auth = () => {
  const navigate = useNavigate();

  return (
    <>
      <Seo
        title="Sign In – Give & Request Go"
        description="Sign in to your account to start donating items or making requests in your community."
        canonicalPath="/auth"
      />
      <AuthForm />
    </>
  );
};

export default Auth;