import { useState } from "react";
import { useNavigate } from "react-router";
import Input from "../../components/UI/Input/InputField";
import Button from "../../components/UI/button/Button";
import Select from "../../components/UI/Input/Select";
import AuthLayout from "../../components/AuthLayout";
import PageMeta from "../../components/pageMetaData/PageMeta";

const Company = () => {
  const [companyWebsite, setCompanyWebsite] = useState("");
  const navigate = useNavigate();
  return (
    <AuthLayout>
      <>
        <PageMeta title="Company" />
        <div className="w-[95%] md:w-sm mx-auto">
          <h1 className="text-2xl font-bold text-center mb-6 text-black dark:text-white">
            Company information
          </h1>

          <div className="space-y-3">
            <Select
              options={[
                { value: "marketing", label: "Marketing" },
                { value: "template", label: "Template" },
                { value: "development", label: "Development" },
              ]}
              placeholder="Company type"
              onChange={(value) => console.log(value)}
            />
            <Select
              options={[
                { value: "marketing", label: "Marketing" },
                { value: "template", label: "Template" },
                { value: "development", label: "Development" },
              ]}
              placeholder="Project specialities"
              onChange={(value) => console.log(value)}
            />
            <Select
              options={[
                { value: "marketing", label: "Marketing" },
                { value: "template", label: "Template" },
                { value: "development", label: "Development" },
              ]}
              placeholder="Primary business priorities"
              onChange={(value) => console.log(value)}
            />
            <Input
              placeholder="(Optional) Company website"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              type="email"
              id="email"
              className="w-full mb-4"
            />
          </div>

          <div className="mb-4">
            <Button
              onClick={() => navigate("/chat")}
              className="w-full bg-[#5CA9FF] text-white py-2"
            >
              Continue
            </Button>
          </div>

          <p
            onClick={() => navigate("/chat")}
            className="text-center text-[#5CA9FF] cursor-pointer hover:underline text-sm mb-6"
          >
            Skip personalization
          </p>

          <div className="mt-6 text-center text-xs text-gray-500">
            <p>
              <span className="cursor-pointer hover:underline">
                Terms of Use
              </span>{" "}
              <span className="cursor-pointer hover:underline">
                Privacy Policy
              </span>
            </p>
          </div>
        </div>
      </>
    </AuthLayout>
  );
};

export default Company;
