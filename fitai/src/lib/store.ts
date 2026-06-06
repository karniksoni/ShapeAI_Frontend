let currentPlan: any = null;
let currentPlanInput: any = null;

export const setGeneratedPlanStore = (
  plan: any,
  input: any
) => {
  currentPlan = plan;
  currentPlanInput = input;
};

export const getGeneratedPlanStore = () => {
  return {
    plan: currentPlan,
    input: currentPlanInput,
  };
};

export const clearGeneratedPlanStore = () => {
  currentPlan = null;
  currentPlanInput = null;
};