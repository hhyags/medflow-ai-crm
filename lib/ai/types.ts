export type AiProviderName = "gemini" | "demo";

export type AiRole = "assistant" | "user";

export type AiMessage = {
  role: AiRole;
  text: string;
};

export type AiCrmContext = {
  page: "crm" | "dashboard" | "billing" | "patient" | "laboratory" | "unknown";
  activeTab?: string;
  role?: string;
  patient?: {
    id: string;
    name: string;
    age: number;
    gender: string;
    condition: string;
    risk: string;
    doctor: string;
    history: string[];
  };
  appointment?: {
    id: string;
    doctor: string;
    department: string;
    token: string;
    time: string;
    status: string;
  };
  prescription?: {
    id: string;
    medicine: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    prescribedBy: string;
    status: string;
  };
  lab?: {
    id: string;
    test: string;
    status: string;
    result: string;
  };
  billing?: {
    pendingCount: number;
    paidCount: number;
    latestBill?: {
      id: string;
      amount: number;
      status: string;
      items: string;
    };
  };
  dashboard?: {
    patients: number;
    appointments: number;
    prescriptions: number;
    pendingBills: number;
    revenue: number;
  };
};

export type AiCompletionRequest = {
  question: string;
  context: AiCrmContext;
  messages?: AiMessage[];
};

export type AiCompletionResult = {
  answer: string;
  provider: AiProviderName;
  usedFallback: boolean;
};

export type AiProvider = {
  name: AiProviderName;
  complete(request: AiCompletionRequest): Promise<AiCompletionResult>;
};
