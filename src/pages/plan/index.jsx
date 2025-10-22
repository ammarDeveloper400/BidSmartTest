import AuthLayout from "../../components/AuthLayout";
import PageMeta from "../../components/pageMetaData/PageMeta";
import Pricing from "./plan";

const PricingPlan = () => {
  return (
    <div>
      <PageMeta title="Pricing Plan" />
      <AuthLayout>
          <Pricing />
      </AuthLayout>
    </div>
  );
};

export default PricingPlan;
