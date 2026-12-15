// Google Form: sends data straight to the form's response endpoint.
const FORM_ID = "1FAIpQLSdY3GuZwfVySxy--KLYTrzapCc5yC2vClmFVjw0PD-b0CO2ZA";
export const FORM_ACTION = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;

export const ENTRY = {
  message: "entry.75927326",
  name: "entry.550721054",
  phone: "entry.914831573",
  email: "entry.1937999209",
  service: "entry.94678490",
};

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export async function submitEnquiry(data: Enquiry) {
  const body = new URLSearchParams();
  body.append(ENTRY.name, data.name);
  body.append(ENTRY.phone, data.phone);
  body.append(ENTRY.email, data.email);
  body.append(ENTRY.service, data.service);
  body.append(ENTRY.message, data.message);

  // no-cors: Google does not return CORS headers, but the response is still recorded.
  await fetch(FORM_ACTION, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
}
