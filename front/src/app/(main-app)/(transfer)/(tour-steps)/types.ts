export type Step = { href: string; title: string };

export type FieldName = "fullName" | "birthDate" | "gender" | "nationalCode" | "passport";

export type Passenger = Record<FieldName, string>;

export type Errors = Partial<Record<FieldName | "terms", string>>;

export type Field = {
  label: string;
  error: string;
  placeholder?: string;
  maxLength?: number;
  inputMode?: "numeric";
  autoComplete?: string;
  dir?: "ltr";
};

export type PassengerFormData = {
  title: string;
  countLabel: string;
  passengerLabel: string;
  maxPassengers: number;
  genders: { value: string; label: string }[];
  fields: Record<FieldName, Field>;
  terms: { label: string; error: string };
  submitLabel: string;
  cancelLabel: string;
  nextHref: string;
};

export type LabelValue = { label: string; value: string };

export type PaymentData = {
  details: {
    title: string;
    columns: string[];
    rows: { id: string; stage: string; amount: number; status: string; deadline: string }[];
    payLabel: string;
    payHref: string;
  };
  passengers: { title: string; list: { id: string; items: LabelValue[] }[] };
  order: {
    title: string;
    items: LabelValue[];
    totals: { label: string; amount: number }[];
    currency: string;
  };
};

type TicketGroup = { label: string; values: string[] };

export type TicketData = {
  heading: string;
  tourName: string;
  tagline: string;
  summary: TicketGroup[];
  details: TicketGroup[];
  wish: string;
  brand: string;
  images: { cover: string; qr: string; logo: string };
};
