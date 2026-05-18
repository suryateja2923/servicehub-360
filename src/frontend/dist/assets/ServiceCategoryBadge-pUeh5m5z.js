import { j as jsxRuntimeExports } from "./index-DKMRbBe8.js";
import { B as Badge } from "./badge-DvYO4XVT.js";
import { W as Wrench, S as ServiceCategory } from "./backend-BrLy4alg.js";
import { S as Scissors, Z as Zap, H as Heart, C as Car } from "./zap-ByibjHqy.js";
import { H as House } from "./house-MnBHrwpF.js";
const SERVICE_CATEGORY_CONFIG = {
  [ServiceCategory.vehicleServices]: {
    label: "Vehicle Services",
    icon: Car,
    className: "bg-blue-50 text-blue-700 border-blue-200"
  },
  [ServiceCategory.homeServices]: {
    label: "Home Services",
    icon: House,
    className: "bg-green-50 text-green-700 border-green-200"
  },
  [ServiceCategory.applianceServices]: {
    label: "Appliance Services",
    icon: Wrench,
    className: "bg-orange-50 text-orange-700 border-orange-200"
  },
  [ServiceCategory.careServices]: {
    label: "Care Services",
    icon: Heart,
    className: "bg-pink-50 text-pink-700 border-pink-200"
  },
  [ServiceCategory.utilityServices]: {
    label: "Utility Services",
    icon: Zap,
    className: "bg-yellow-50 text-yellow-700 border-yellow-200"
  },
  [ServiceCategory.beautyServices]: {
    label: "Beauty Services",
    icon: Scissors,
    className: "bg-purple-50 text-purple-700 border-purple-200"
  }
};
function ServiceCategoryBadge({
  category,
  showIcon = true,
  size = "md"
}) {
  const config = SERVICE_CATEGORY_CONFIG[category];
  const Icon = config.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: `inline-flex items-center gap-1 font-medium ${size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1"} ${config.className}`,
      children: [
        showIcon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5" }),
        config.label
      ]
    }
  );
}
export {
  ServiceCategoryBadge as S,
  SERVICE_CATEGORY_CONFIG as a
};
