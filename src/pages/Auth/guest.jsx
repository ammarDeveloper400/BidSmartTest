import { useState } from "react";
import { useNavigate } from "react-router";
import httpRequest from "../../axios";
import { toast } from "react-toastify";
import PageMeta from "../../components/pageMetaData/PageMeta";
import AuthLayout from "../../components/AuthLayout";
import Input from "../../components/UI/Input/InputField";
import Button from "../../components/UI/button/Button";
import { LOGIN_AS_GUEST } from "../../constant";

const GuestLogin = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await httpRequest.post(LOGIN_AS_GUEST, {
        name,
      });

      if (response.data) {
        localStorage.setItem("UserAuthData", JSON.stringify(response.data));
        localStorage.setItem("sessionId", response.data.session_id);
        localStorage.setItem("userID", response.data.user_id);

        navigate("/plan");
      } else {
        toast.error(response.data.message || "Request failed.");
      }
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageMeta title="ConstructIQ | Guest Login" description="ConstructIQ" />
      <AuthLayout>
        <div className="w-full md:w-xs mx-auto">
          {/* Headings */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-center mb-2 text-black dark:text-white">
              Continue as a Guest
            </h1>
          </div>

          {/* Inputs */}
          <div className="mb-4">
            <div className="relative">
              <Input
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                id="name"
                className="w-full mb-4"
              />
            </div>

            {/* Continue Button */}
            <Button
              variant="secondary"
              onClick={handleLogin}
              className="w-full bg-[#5CA9FF] text-white py-2"
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </Button>
          </div>

          {/* Social login */}
          <div className="mt-6 text-center">
            <p className="text-black dark:text-white text-md">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/signin")}
                className="text-[#5CA9FF] cursor-pointer"
              >
                login
              </span>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <div className="flex gap-2 justify-center">
              <p className="cursor-pointer hover:underline">Terms of Use</p>
              <p className="cursor-pointer hover:underline">Privacy Policy</p>
            </div>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default GuestLogin;
