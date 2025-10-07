import React from "react";

const PayrollSetting = () => {
  const header = [
    { key: "name", label: "Name" },
    { key: "type", label: "Type" },
    { key: "calculationType", label: "Calculation Type" },
    { key: "basic", label: "Basic" },
    { key: "gross", label: "Gross" },
    { key: "actions", label: "Actions" },
  ];
  const data = [
    {
      name: "office rent",
      type: "Deduct",
      calculationType: "Fixed",
      basic: "No",
      gross: "",
      actions: "",
    },
    {
      name: "anything",
      type: "Earn",
      calculationType: "Fixed",
      basic: "No",
      gross: "",
      actions: "",
    },
    {
      name: "office rent",
      type: "Deduct",
      calculationType: "Fixed",
      basic: "No",
      gross: "",
      actions: "",
    },
  ];
  return <div>
    
  </div>;
};

export default PayrollSetting;
