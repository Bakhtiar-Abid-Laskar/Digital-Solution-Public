import { handleFormSubmission } from "@/lib/form-handler";
import { sendContactEmail } from "@/lib/mail";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  return handleFormSubmission({
    request,
    routeKey: "contact",
    schema: contactSchema,
    sendEmail: sendContactEmail,
  });
}
