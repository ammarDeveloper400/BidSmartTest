import { useState } from "react";
import { useNavigate } from "react-router";
// import { GET_SESSION_FILE, LOGIN, SIGNUP } from "../../constant";
import { toast } from "react-toastify";
import httpRequest from "../../axios";
// import { addFile } from "../../store/fileUploadSlice";
// import { useDispatch } from "react-redux";
import { FaApple, FaGoogle, FaLinkedinIn } from "react-icons/fa";
import { BsWindows } from "react-icons/bs";
import { GoEyeClosed } from "react-icons/go";
import { IoEyeOutline } from "react-icons/io5";
import Input from "../../components/UI/Input/InputField";
import Button from "../../components/UI/button/Button";
import AuthLayout from "../../components/AuthLayout";
import PageMeta from "../../components/pageMetaData/PageMeta";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { LOGIN, SIGNUP, USER_CHATS } from "../../constant";
import { addChats } from "../../store/chatSlice";
import { useDispatch } from "react-redux";
// import { upsertChat } from "../../store/chatSlice";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [passwordInput, setPasswordInput] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [login, setLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Password requirements
  const requirements = [
    { label: "8 or more characters", regex: /.{8,}/ },
    { label: "At least one uppercase letter (A–Z)", regex: /[A-Z]/ },
    { label: "At least one number (0–9)", regex: /\d/ },
    {
      label: "At least one special character (e.g. ! @ # $ % & *)",
      regex: /[!@#$%^&*]/,
    },
  ];

  const matched = requirements.filter((req) => req.regex.test(password));

  const strength =
    matched.length <= 1 ? "Weak" : matched.length <= 3 ? "Medium" : "Strong";

  const getStrengthColor = () => {
    if (strength === "Weak") return "bg-red-500";
    if (strength === "Medium") return "bg-yellow-500";
    return "bg-green-500";
  };

  // --- Validations ---
  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required.";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value) ? "" : "Enter a valid email address.";
  };

  const validatePassword = (value) => {
    if (!value.trim()) return "Password is required.";
    if (matched.length < requirements.length) {
      return "Password does not meet all requirements.";
    }
    return "";
  };

  const validateConfirmPassword = (value) => {
    if (!value.trim()) return "Confirm password is required.";
    if (value !== password) return "Passwords do not match.";
    return "";
  };

  // --- Handlers ---
  const handleContinue = () => {
    if (!passwordInput) {
      const error = validateEmail(email);
      if (error) {
        setEmailError(error);
        return;
      }
      setEmailError("");
      setPasswordInput(true);
      return;
    }

    // For login and signup
    if (!password) {
      setPasswordError("Password is required.");
      return;
    }

    if (!login) {
      const passwordErr = validatePassword(password);
      const confirmErr = validateConfirmPassword(confirmPassword);

      if (passwordErr) {
        setPasswordError(passwordErr);
        return;
      }
      if (confirmErr) {
        setConfirmPasswordError(confirmErr);
        return;
      }
    }

    // Clear errors before request
    setPasswordError("");
    if (!login) setConfirmPasswordError("");

    handleAuth();
  };

  // const getUserFiles = async (userID) => {
  //   try {
  //     const response = await httpRequest.get(GET_SESSION_FILE(userID));
  //     const payload = {
  //       files: response?.data?.tracevault_response?.data?.files,
  //       replaceFile: true,
  //     };
  //     dispatch(addFile(payload));
  //   } catch (err) {
  //     console.error("File fetch error:", err);
  //   }
  // };
  const getUserChats = async () => {
    try {
      const response = await httpRequest.get(USER_CHATS);
      // console.log("chat response", response);
      const chats = response?.data?.chats.map((chat) => ({
        chat_id: chat.chat_id,
        name: chat.chat_name || "Untitled Chat",
      }));
      // console.log("chats", chats);
      dispatch(addChats(chats));
      // dispatch(upsertChat({chats: response?.data?.chats || []}));
    } catch (err) {
      console.error("File fetch error:", err);
    }
  };

  const handleAuth = async () => {
    try {
      setLoading(true);
      const response = await httpRequest.post(login ? LOGIN : SIGNUP, {
        email,
        password,
      });

      if (response.data) {
        localStorage.setItem("UserAuthData", JSON.stringify(response.data));
        localStorage.setItem("sessionId", response.data.session_id);
        localStorage.setItem("userID", response.data.user_id);
        // await getUserFiles(response.data.user_id);
        await getUserChats();
        navigate("/plan");
      } else {
        toast.error(response.data.message || "Request failed.");
      }
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Disable button while invalid
  const isDisabled =
    (!passwordInput && !!emailError) ||
    (passwordInput &&
      (!password || !!passwordError || (!login && !!confirmPasswordError)));

  return (
    <>
      <PageMeta title="ConstructIQ |  Signin" description="ConstructIQ" />
      <AuthLayout>
        <div className="w-full md:w-sm mx-auto">
          {/* Headings */}
          {!passwordInput ? (
            <div className="mb-6">
              <h1 className="text-[16px] md:text-2xl font-bold text-center mb-2 text-black dark:text-white">
                {login
                  ? "Welcome back!"
                  : "Sign Up and start your 7-day free trial"}
              </h1>
              {!login && (
                <p className="text-center text-black dark:text-white text-sm opacity-50">
                  Credit card required for Trial!
                </p>
              )}
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-center mb-2 text-black dark:text-white">
                Choose your password
              </h1>
              <p className="text-center text-black dark:text-white text-sm opacity-50 mb-4">
                Set your password for ConstructIQ to continue
              </p>
            </>
          )}

          {/* Inputs */}
          <div className="mb-4">
            {/* Email */}
            <div className="relative">
              <Input
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (!passwordInput) {
                    setEmailError(validateEmail(e.target.value));
                  }
                }}
                type="email"
                id="email"
                className="w-full mb-4"
                disabled={passwordInput}
              />
              {passwordInput && (
                <span
                  onClick={() => setPasswordInput(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 cursor-pointer"
                >
                  Edit
                </span>
              )}
            </div>
            {emailError && !passwordInput && (
              <p className="text-red-500 text-sm mb-4">{emailError}</p>
            )}

            {/* Password + Confirm */}
            {passwordInput && (
              <>
                {/* Password */}
                <div className="mb-4 relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (!login) {
                        setPasswordError(validatePassword(e.target.value));
                      }
                    }}
                    className="w-full"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-3 top-1/2"
                  >
                    {showPassword ? (
                      <MdOutlineRemoveRedEye className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <GoEyeClosed className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </span>
                </div>
                {passwordError && (
                  <p className="text-red-500 text-sm mb-4">{passwordError}</p>
                )}

                {/* Strength bar (Sign Up only) */}
                {!login && password && (
                  <>
                    <div className="w-full h-2 rounded-full mb-2 bg-gray-700">
                      <div
                        className={`h-2 rounded-full ${getStrengthColor()}`}
                        style={{
                          width: `${
                            (matched.length / requirements.length) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <p
                      className={`font-medium mb-2 ${
                        strength === "Weak"
                          ? "text-red-500"
                          : strength === "Medium"
                          ? "text-yellow-500"
                          : "text-green-500"
                      }`}
                    >
                      {strength}
                    </p>
                    <ul className="mt-2 text-sm space-y-1 mb-4">
                      {requirements.map((req, index) => {
                        const isMet = req.regex.test(password);
                        return (
                          <li
                            key={index}
                            className={`flex items-center gap-2 ${
                              isMet ? "text-green-500" : "text-gray-400"
                            }`}
                          >
                            {isMet ? "✓" : "✗"} {req.label}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}

                {/* Confirm Password (Sign Up only) */}
                {!login && (
                  <div className="mb-4 relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setConfirmPasswordError(
                          validateConfirmPassword(e.target.value)
                        );
                      }}
                      className="w-full"
                    />
                    <span
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-3 top-1/2"
                    >
                      {showConfirmPassword ? (
                        <IoEyeOutline className="fill-gray-500 dark:fill-gray-400 size-5" />
                      ) : (
                        <GoEyeClosed className="fill-gray-500 dark:fill-gray-400 size-5" />
                      )}
                    </span>
                  </div>
                )}
                {confirmPasswordError && (
                  <p className="text-red-500 text-sm mb-4">
                    {confirmPasswordError}
                  </p>
                )}
              </>
            )}

            {/* Continue Button */}
            <Button
              onClick={handleContinue}
              className="w-full bg-[#5CA9FF] text-white py-2"
              disabled={isDisabled || loading}
            >
              {loading
                ? "Loading..."
                : passwordInput
                ? login
                  ? "Log In"
                  : "Sign Up"
                : "Continue"}
            </Button>
          </div>

          {/* Switch login/signup */}
          <p className="text-center text-black dark:text-white text-sm mb-6">
            {login ? "Don't have an account?" : "Already have an account?"}{" "}
            <span
              onClick={() => setLogin(!login)}
              className="text-[#5CA9FF] cursor-pointer hover:underline"
            >
              {loading ? "Loading..." : login ? "Sign up" : "Log in"}
            </span>
          </p>

          {/* Social login */}
          {!passwordInput && (
            <>
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-[90%] mx-auto border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white dark:bg-[#1F1F1F] px-2 text-sm text-gray-500">
                    OR
                  </span>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                {[FaGoogle, BsWindows, FaApple, FaLinkedinIn].map((Icon, i) => (
                  <div
                    key={i}
                    className="border border-[#5CA9FF] dark:text-white p-3 cursor-pointer rounded-md"
                  >
                    <Icon size={18} />
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="mt-6 text-center">
            <p className="text-black dark:text-white text-md">
              Continue as a{" "}
              <span
                onClick={() => navigate("/guest")}
                className="text-[#5CA9FF] cursor-pointer"
              >
                Guest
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

export default SignIn;
